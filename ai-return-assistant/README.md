# AI Return Assistant

A Siena-style return/exchange agent that simulates conversational AI for processing returns and exchanges with empathy and intelligence.

## Features

### 🤖 Conversational AI Flow
- Natural language interaction
- Guided questions to collect necessary information
- Quick-reply buttons for common responses
- Context-aware follow-up questions

### 🎯 Intent Recognition
- Understands different return reasons (defective, wrong size, wrong item, etc.)
- Identifies customer needs from descriptions
- Adapts conversation flow based on context

### ⚖️ Smart Decision Logic
- **Auto-approve**: Defective items, wrong items, within return window
- **Exchange offered**: Size/fit issues with alternative suggestions
- **Needs review**: Edge cases requiring human intervention
- Policy-based routing (30-day return window, order status checks)

### 📦 Shopify API Mock
- Realistic order data with multiple items
- Order lookup by order number
- Return request processing
- Label generation with tracking numbers

### 💙 Empathy-First Responses
- Context-appropriate empathy messages
- Supportive tone throughout conversation
- Offers alternatives and solutions
- Clear next steps

### 🏷️ Auto-Generated Return Labels
- Prepaid shipping labels with tracking
- Carrier information (UPS, FedEx, etc.)
- Estimated refund amounts
- Return address details
- Beautiful visual presentation

## Technology Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React hooks

## Getting Started

### From the root directory:

```bash
# Install dependencies (if not already done)
npm install

# Run development server
npm run dev:return-assistant

# Build for production
npm run build:return-assistant
```

### From this directory:

```bash
# Run development server
npm run dev

# Build for production
npm run build
```

The app will be available at http://localhost:5173/

## How It Works

### Conversation Flow

1. **Greeting**: Welcomes customer and asks for order number
2. **Order Lookup**: Validates order and displays items
3. **Item Selection**: Customer selects items to return
4. **Reason Collection**: Asks why they're returning (with quick replies)
5. **Details**: Collects description of the issue
6. **Exchange Preference**: For size/wrong item, asks about exchange vs refund
7. **Processing**: Analyzes request and makes decision
8. **Resolution**: Generates label or provides next steps

### Decision Logic

```typescript
Decision Logic:
├── Defective/Damaged → Auto-approve with empathy
├── Wrong Item → Auto-approve + exchange offer
├── Wrong Size → Exchange offered + alternatives
├── Changed Mind
│   ├── Within 30 days → Approve
│   └── Outside window → Needs review
└── Other → Needs review
```

## Mock Data

### Test Orders

Try these order numbers in the app:

- **#1234** (ORD-001): 2 items - T-shirt and Jeans
- **#1235** (ORD-002): 3 items - Winter Jacket, Beanie, Gloves

### Return Reasons

- Wrong size or fit
- Item is defective or damaged
- Wrong item received
- Changed my mind
- Other reason

## Project Structure

```
ai-return-assistant/
├── src/
│   ├── services/
│   │   ├── shopifyMock.ts        # Mock Shopify API
│   │   └── conversationAgent.ts  # Conversation flow logic
│   ├── types.ts                  # TypeScript interfaces
│   ├── App.tsx                   # Main chat interface
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind styles
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## Key Components

### ConversationAgent
Manages conversation state and flow:
- Processes user messages
- Determines next conversation step
- Generates appropriate responses
- Maintains conversation context

### Shopify Mock API
Simulates Shopify order and return APIs:
- Order lookup and retrieval
- Return decision processing
- Label generation
- Business logic enforcement

### App Component
Main chat interface with:
- Message display
- Quick reply buttons
- Input handling
- Return label visualization
- Typing indicators

## Extending the App

### Add Claude API Integration

To make the conversation truly dynamic with Claude:

1. Install the Anthropic SDK:
```bash
npm install @anthropic-ai/sdk
```

2. Update `conversationAgent.ts` to call Claude API
3. Add prompt engineering for empathetic responses
4. Maintain conversation context in messages

### Add Real Shopify Integration

Replace `shopifyMock.ts` with actual Shopify API calls:

1. Install Shopify API library
2. Add authentication
3. Implement real order lookup
4. Connect to actual return processing

### Enhance Decision Logic

- Add more return policies
- Integrate with inventory systems
- Check product-specific return rules
- Add fraud detection

## Design Philosophy

This prototype demonstrates:

1. **End-to-end thinking**: Order lookup → Questions → Decision → Response
2. **Intent recognition**: Understanding why customers are returning
3. **Decision logic**: Policy-based routing with empathy
4. **Conversational AI**: Natural, supportive dialogue
5. **Beautiful UI**: Clean, accessible chat interface

## Demo Scenarios

### Scenario 1: Defective Item
1. Enter order #1234
2. Select item 1 (T-shirt)
3. Choose "Defective/damaged"
4. Describe the issue
5. → Auto-approved with label generated

### Scenario 2: Wrong Size
1. Enter order #1235
2. Select item 1 (Jacket)
3. Choose "Wrong size or fit"
4. Describe sizing issue
5. Asked about exchange vs refund
6. → Exchange offered with alternatives

### Scenario 3: Changed Mind
1. Enter any order
2. Select any item
3. Choose "Changed my mind"
4. Provide brief description
5. → Approved (within 30 days) or needs review

## License

MIT

---

Built with empathy + technical reasoning ✨
