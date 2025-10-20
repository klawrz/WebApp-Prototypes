# Support Troubleshooting Flowchart

An intelligent support troubleshooting flowchart generator that uses AI to analyze support tickets and create structured diagnostic paths with visual flow diagrams.

## Features

- **AI-Powered Analysis**: Uses Claude to analyze support tickets and understand core issues
- **Structured Diagnostic Flows**: Generates logical decision trees with clear yes/no paths
- **Visual Flow Maps**: Interactive Mermaid diagrams showing the entire troubleshooting flow
- **Detailed Explanations**: Each step includes rationale for why it's important
- **Customer Empathy**: Designed with customer frustration and support agent efficiency in mind
- **Resolution Paths**: Clear terminal nodes with actionable solutions

## What It Does

Feed in a sample support ticket (like "chat widget not showing up on headless theme") and the system outputs:
1. **Root Cause Analysis**: AI's assessment of the likely issue
2. **Visual Flow Map**: A Mermaid diagram showing the decision tree
3. **Step-by-Step Guide**: Detailed diagnostic steps with:
   - Questions to ask/verify
   - Explanations for each step
   - Next steps based on yes/no answers
   - Resolution instructions

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Anthropic Claude API** for AI-powered troubleshooting logic
- **Mermaid.js** for flow diagram visualization

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An Anthropic API key ([get one here](https://console.anthropic.com/))

### Installation

1. Clone the repository:
```bash
git clone https://github.com/klawrz/WebApp-Prototypes.git
cd WebApp-Prototypes/support-troubleshooting-flowchart
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```bash
cp .env.example .env
```

4. Add your Anthropic API key to `.env`:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

### Running the Application

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Enter Ticket Information**:
   - Provide the support ticket description (required)
   - Optionally add customer context (platform, tech stack, etc.)
   - Optionally add previous troubleshooting attempts

2. **Generate Flow**:
   - Click "Generate Troubleshooting Flow"
   - Wait for AI analysis (typically 5-10 seconds)

3. **Review Results**:
   - See the root cause analysis
   - Explore the visual flow diagram
   - Review detailed steps with explanations

## Example Use Cases

### Example 1: Chat Widget Issue
```
Ticket: "Chat widget not showing up on headless theme"
Context: "Shopify store with custom Next.js theme"
Previous Attempts: "Tried clearing cache and reinstalling app"
```

### Example 2: Authentication Problem
```
Ticket: "Users getting logged out randomly"
Context: "SaaS application, happens mostly on mobile devices"
Previous Attempts: "Checked session timeout settings"
```

### Example 3: Integration Issue
```
Ticket: "Slack notifications not being sent"
Context: "Enterprise plan, using OAuth integration"
Previous Attempts: "Verified webhook URL is correct"
```

## Project Structure

```
support-troubleshooting-flowchart/
├── app/
│   ├── api/
│   │   └── generate-flow/
│   │       └── route.ts          # API endpoint for flow generation
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main application page
├── components/
│   ├── FlowVisualization.tsx     # Displays the flow results
│   ├── MermaidDiagram.tsx        # Renders Mermaid diagrams
│   └── TicketForm.tsx            # Input form for tickets
├── lib/
│   └── ai-troubleshooter.ts      # AI logic and flow generation
├── types/
│   └── index.ts                  # TypeScript type definitions
└── package.json
```

## How It Works

1. **Input Processing**: User submits a support ticket with description and context
2. **AI Analysis**: Claude analyzes the ticket using a specialized system prompt
3. **Flow Generation**: AI creates a structured decision tree with diagnostic steps
4. **Visualization**: Mermaid diagram is generated from the step data
5. **Display**: Results are shown with both visual and detailed text views

## API Response Structure

The AI generates flows with this structure:

```typescript
{
  "ticket": "User's issue description",
  "rootCause": "AI's analysis of likely issue",
  "startStepId": "step1",
  "steps": {
    "step1": {
      "id": "step1",
      "question": "Check if X is configured?",
      "explanation": "Why this matters...",
      "category": "investigation",
      "nextSteps": {
        "yes": "step2",
        "no": "step3"
      }
    }
  },
  "mermaidDiagram": "graph TD..."
}
```

## Customization

### Modifying AI Behavior

Edit the system prompt in `lib/ai-troubleshooter.ts` to:
- Adjust the tone and empathy level
- Change the number of steps generated
- Add domain-specific knowledge
- Modify resolution formats

### Styling

The app uses Tailwind CSS. Modify:
- `tailwind.config.ts` for theme customization
- Component files for specific style changes
- `app/globals.css` for global styles

## Building for Production

```bash
npm run build
npm start
```

## Future Enhancements

- [ ] Export flows as PDF or markdown
- [ ] Save and share flows via URL
- [ ] Flow history and templates
- [ ] Multi-language support
- [ ] Integration with ticketing systems (Zendesk, Intercom, etc.)
- [ ] Analytics on common issue patterns
- [ ] Collaborative flow editing
- [ ] A/B testing different troubleshooting approaches

## License

ISC

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.
