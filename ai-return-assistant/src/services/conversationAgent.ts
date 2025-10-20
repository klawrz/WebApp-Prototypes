import { ConversationState, Message, ReturnReason } from '../types';
import { shopifyMockAPI } from './shopifyMock';

export type ConversationStep =
  | 'greeting'
  | 'order-lookup'
  | 'item-selection'
  | 'reason-selection'
  | 'details-collection'
  | 'exchange-preference'
  | 'processing'
  | 'complete';

export interface ConversationResponse {
  message: string;
  nextStep: ConversationStep;
  options?: { label: string; value: string }[];
  requiresInput?: boolean;
}

export class ConversationAgent {
  private state: ConversationState = {};
  private currentStep: ConversationStep = 'greeting';

  constructor() {
    this.state = {};
    this.currentStep = 'greeting';
  }

  getState(): ConversationState {
    return { ...this.state };
  }

  getCurrentStep(): ConversationStep {
    return this.currentStep;
  }

  async processMessage(userMessage: string): Promise<ConversationResponse> {
    switch (this.currentStep) {
      case 'greeting':
        return this.handleGreeting();

      case 'order-lookup':
        return await this.handleOrderLookup(userMessage);

      case 'item-selection':
        return this.handleItemSelection(userMessage);

      case 'reason-selection':
        return this.handleReasonSelection(userMessage);

      case 'details-collection':
        return this.handleDetailsCollection(userMessage);

      case 'exchange-preference':
        return this.handleExchangePreference(userMessage);

      default:
        return {
          message: "I'm not sure what to do next. Let me start over.",
          nextStep: 'greeting'
        };
    }
  }

  private handleGreeting(): ConversationResponse {
    this.currentStep = 'order-lookup';
    return {
      message: "Hi there! I'm here to help you with your return or exchange. To get started, could you please provide your order number? It should look something like #1234.",
      nextStep: 'order-lookup',
      requiresInput: true
    };
  }

  private async handleOrderLookup(orderNumber: string): Promise<ConversationResponse> {
    // Clean up the order number
    const cleanOrderNumber = orderNumber.trim().replace(/^#/, '');

    try {
      const order = await shopifyMockAPI.findOrder(cleanOrderNumber);

      if (!order) {
        return {
          message: "Hmm, I couldn't find an order with that number. Could you double-check and try again? The order number is usually in your confirmation email.",
          nextStep: 'order-lookup',
          requiresInput: true
        };
      }

      this.state.orderId = order.id;
      this.currentStep = 'item-selection';

      const itemList = order.items.map((item, idx) =>
        `${idx + 1}. ${item.name} (${item.variant}) - $${item.price}`
      ).join('\n');

      return {
        message: `Great! I found your order ${order.orderNumber} from ${new Date(order.orderDate).toLocaleDateString()}.\n\nHere are the items in your order:\n${itemList}\n\nWhich item(s) would you like to return? You can tell me the number(s), or describe the item.`,
        nextStep: 'item-selection',
        requiresInput: true
      };
    } catch (error) {
      return {
        message: "I'm having trouble looking up that order right now. Could you try again?",
        nextStep: 'order-lookup',
        requiresInput: true
      };
    }
  }

  private async handleItemSelection(userMessage: string): Promise<ConversationResponse> {
    const order = await shopifyMockAPI.getOrder(this.state.orderId!);
    if (!order) {
      return {
        message: "Something went wrong. Let's start over.",
        nextStep: 'greeting'
      };
    }

    // Parse item selection (look for numbers or item names)
    const selectedIndices: number[] = [];
    const numbers = userMessage.match(/\d+/g);

    if (numbers) {
      numbers.forEach(num => {
        const idx = parseInt(num) - 1;
        if (idx >= 0 && idx < order.items.length) {
          selectedIndices.push(idx);
        }
      });
    }

    // If no numbers found, try to match item names
    if (selectedIndices.length === 0) {
      order.items.forEach((item, idx) => {
        const itemNameLower = item.name.toLowerCase();
        const messageLower = userMessage.toLowerCase();
        if (messageLower.includes(itemNameLower) ||
            itemNameLower.includes(messageLower.split(' ')[0])) {
          selectedIndices.push(idx);
        }
      });
    }

    // Default to first item if nothing matched
    if (selectedIndices.length === 0) {
      selectedIndices.push(0);
    }

    this.state.selectedItems = selectedIndices.map(idx => order.items[idx].id);
    this.currentStep = 'reason-selection';

    const selectedItemNames = selectedIndices.map(idx =>
      order.items[idx].name
    ).join(', ');

    return {
      message: `Got it! You'd like to return: ${selectedItemNames}.\n\nCould you tell me why you're returning ${selectedIndices.length > 1 ? 'these items' : 'this item'}?`,
      nextStep: 'reason-selection',
      options: [
        { label: 'Wrong size or fit', value: 'wrong-size' },
        { label: 'Item is defective or damaged', value: 'defective' },
        { label: 'Wrong item received', value: 'wrong-item' },
        { label: 'Changed my mind', value: 'changed-mind' },
        { label: 'Other reason', value: 'other' }
      ]
    };
  }

  private handleReasonSelection(userMessage: string): ConversationResponse {
    // Map user input to return reason
    const messageLower = userMessage.toLowerCase();
    let reason: ReturnReason = 'other';

    if (messageLower.includes('defect') || messageLower.includes('damaged') ||
        messageLower.includes('broken') || messageLower === 'defective') {
      reason = 'defective';
    } else if (messageLower.includes('wrong') && (messageLower.includes('size') || messageLower.includes('fit'))) {
      reason = 'wrong-size';
    } else if (messageLower.includes('wrong') && messageLower.includes('item')) {
      reason = 'wrong-item';
    } else if (messageLower.includes('changed') || messageLower.includes('mind') ||
               messageLower.includes("don't want")) {
      reason = 'changed-mind';
    }

    this.state.reason = reason;
    this.currentStep = 'details-collection';

    let empathyMessage = '';
    switch (reason) {
      case 'defective':
      case 'damaged':
        empathyMessage = "I'm really sorry to hear that! A defective item is definitely not what we want you to receive.";
        break;
      case 'wrong-item':
        empathyMessage = "Oh no! That's completely our mistake, and I apologize for the mix-up.";
        break;
      case 'wrong-size':
        empathyMessage = "I totally understand - finding the right size online can be challenging!";
        break;
      case 'changed-mind':
        empathyMessage = "No problem at all! We want you to be completely happy with your purchase.";
        break;
      default:
        empathyMessage = "Thanks for letting me know.";
    }

    return {
      message: `${empathyMessage}\n\nCould you provide a few more details about the issue? This will help us process your return faster. (Just a brief description is fine!)`,
      nextStep: 'details-collection',
      requiresInput: true
    };
  }

  private handleDetailsCollection(userMessage: string): ConversationResponse {
    this.state.description = userMessage;

    // If it's a size issue, ask about exchange
    if (this.state.reason === 'wrong-size' || this.state.reason === 'wrong-item') {
      this.currentStep = 'exchange-preference';
      return {
        message: "Thanks for the details! Would you like to exchange this for the correct size/item, or would you prefer a refund?",
        nextStep: 'exchange-preference',
        options: [
          { label: 'Exchange for correct item', value: 'exchange' },
          { label: 'Refund please', value: 'refund' }
        ]
      };
    }

    // Otherwise, move to processing
    this.state.preferExchange = false;
    this.currentStep = 'processing';

    return {
      message: "Perfect! I have all the information I need. Let me process your return request right now...",
      nextStep: 'processing'
    };
  }

  private handleExchangePreference(userMessage: string): ConversationResponse {
    const messageLower = userMessage.toLowerCase();
    this.state.preferExchange = messageLower.includes('exchange') ||
                                 messageLower.includes('yes') ||
                                 messageLower === 'exchange';

    this.currentStep = 'processing';

    if (this.state.preferExchange) {
      return {
        message: "Excellent! I'll make sure to note that you'd like an exchange. Processing your request now...",
        nextStep: 'processing'
      };
    } else {
      return {
        message: "Got it - we'll process a refund for you. Let me get that started...",
        nextStep: 'processing'
      };
    }
  }

  reset(): void {
    this.state = {};
    this.currentStep = 'greeting';
  }
}
