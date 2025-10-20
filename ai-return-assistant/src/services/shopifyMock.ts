import { Order, OrderItem, ReturnRequest, ReturnLabel, ReturnDecisionResult } from '../types';

// Mock order database
const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    orderNumber: '#1234',
    customerName: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    orderDate: '2024-01-15',
    status: 'delivered',
    total: 129.99,
    items: [
      {
        id: 'ITEM-001',
        name: 'Classic White T-Shirt',
        variant: 'Medium',
        quantity: 2,
        price: 29.99,
        sku: 'TSH-WHT-M',
        imageUrl: 'https://via.placeholder.com/150/fff/000?text=T-Shirt'
      },
      {
        id: 'ITEM-002',
        name: 'Denim Jeans',
        variant: '32x32',
        quantity: 1,
        price: 69.99,
        sku: 'JNS-DEN-3232',
        imageUrl: 'https://via.placeholder.com/150/4169E1/fff?text=Jeans'
      }
    ]
  },
  {
    id: 'ORD-002',
    orderNumber: '#1235',
    customerName: 'Mike Chen',
    email: 'mike.chen@email.com',
    orderDate: '2024-01-18',
    status: 'delivered',
    total: 199.99,
    items: [
      {
        id: 'ITEM-003',
        name: 'Winter Jacket',
        variant: 'Large / Black',
        quantity: 1,
        price: 149.99,
        sku: 'JKT-WIN-L-BLK',
        imageUrl: 'https://via.placeholder.com/150/000/fff?text=Jacket'
      },
      {
        id: 'ITEM-004',
        name: 'Wool Beanie',
        variant: 'One Size',
        quantity: 1,
        price: 24.99,
        sku: 'HAT-BEN-OS',
        imageUrl: 'https://via.placeholder.com/150/FF6347/fff?text=Beanie'
      },
      {
        id: 'ITEM-005',
        name: 'Leather Gloves',
        variant: 'Medium',
        quantity: 1,
        price: 34.99,
        sku: 'GLV-LTH-M',
        imageUrl: 'https://via.placeholder.com/150/8B4513/fff?text=Gloves'
      }
    ]
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const shopifyMockAPI = {
  // Find order by order number or email
  async findOrder(orderNumber: string): Promise<Order | null> {
    await delay(800);
    const order = mockOrders.find(
      o => o.orderNumber.toLowerCase() === orderNumber.toLowerCase() ||
           o.id.toLowerCase() === orderNumber.toLowerCase()
    );
    return order || null;
  },

  // Get order by ID
  async getOrder(orderId: string): Promise<Order | null> {
    await delay(500);
    return mockOrders.find(o => o.id === orderId) || null;
  },

  // Process return request and make decision
  async processReturn(request: ReturnRequest): Promise<ReturnDecisionResult> {
    await delay(1500);

    const order = await this.getOrder(request.orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    const returnedItems = order.items.filter(item =>
      request.itemIds.includes(item.id)
    );

    const totalRefund = returnedItems.reduce((sum, item) =>
      sum + (item.price * item.quantity), 0
    );

    // Decision logic based on return reason
    let decision: ReturnDecisionResult;

    switch (request.reason) {
      case 'defective':
      case 'damaged':
        decision = {
          decision: 'approved',
          reasoning: 'Product quality issue identified. Immediate approval for return.',
          empathyMessage: "I'm so sorry you received a defective item. That's definitely not the experience we want for you. We'll get this sorted right away!",
          label: this.generateReturnLabel(order, returnedItems, totalRefund)
        };
        break;

      case 'wrong-item':
        decision = {
          decision: 'approved',
          reasoning: 'Fulfillment error. Customer received incorrect item.',
          empathyMessage: "Oh no! It looks like we sent you the wrong item. That's completely our mistake, and I apologize for the inconvenience. Let's get you the right product!",
          label: this.generateReturnLabel(order, returnedItems, totalRefund),
          alternatives: request.preferExchange ? [
            "We can expedite shipping on the correct item to you today",
            "We'll waive any price difference if you'd like to choose a different product"
          ] : []
        };
        break;

      case 'wrong-size':
        decision = {
          decision: 'exchange-offered',
          reasoning: 'Size issue. Offer exchange for correct size.',
          empathyMessage: "I understand sizing can be tricky, especially when ordering online. Let's find the perfect fit for you!",
          label: this.generateReturnLabel(order, returnedItems, totalRefund),
          alternatives: [
            "Would you like to exchange for a different size?",
            "We can provide detailed measurements to help you choose",
            "You can also keep the item for 50% off if you'd like"
          ]
        };
        break;

      case 'changed-mind':
        // Check if within return window (30 days)
        const orderDate = new Date(order.orderDate);
        const daysSinceOrder = Math.floor(
          (Date.now() - orderDate.getTime()) / (1000 * 60 * 60 * 24)
        );

        if (daysSinceOrder <= 30 && order.status === 'delivered') {
          decision = {
            decision: 'approved',
            reasoning: 'Within 30-day return window. Standard return approved.',
            empathyMessage: "No problem at all! We want you to love everything you order. I'll help you process this return.",
            label: this.generateReturnLabel(order, returnedItems, totalRefund)
          };
        } else {
          decision = {
            decision: 'needs-review',
            reasoning: 'Outside standard return window. Requires manual review.',
            empathyMessage: "I see this order is outside our standard 30-day return window, but I want to help however I can. Let me check with our team to see what options we have for you.",
            alternatives: [
              "Store credit option available",
              "One-time exception may be possible"
            ]
          };
        }
        break;

      default:
        decision = {
          decision: 'needs-review',
          reasoning: 'Return reason requires additional information.',
          empathyMessage: "Thanks for providing those details. I want to make sure we handle this properly, so I'm going to review your request personally.",
          alternatives: [
            "Can you provide more details about the issue?",
            "Photos would be helpful if possible"
          ]
        };
    }

    return decision;
  },

  // Generate return label
  generateReturnLabel(order: Order, items: OrderItem[], refundAmount: number): ReturnLabel {
    const trackingNumber = `1Z${Math.random().toString(36).substring(2, 11).toUpperCase()}`;

    return {
      trackingNumber,
      carrier: 'UPS',
      labelUrl: `https://example.com/labels/${trackingNumber}.pdf`,
      returnAddress: '123 Warehouse St, Returns Dept, City, ST 12345',
      estimatedRefund: refundAmount,
      refundMethod: 'Original payment method'
    };
  },

  // Get all orders (for testing)
  async getAllOrders(): Promise<Order[]> {
    await delay(300);
    return mockOrders;
  }
};
