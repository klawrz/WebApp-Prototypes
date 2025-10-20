# Script Debugger

An AI-powered tool for debugging scripts and Liquid code with empathy and technical precision. Built for Siena to provide the perfect blend of support that merchants need.

## Features

### Core Functionality
- **Smart Code Analysis**: Detects common script and Liquid syntax errors
- **Automatic Fixes**: Provides corrected versions of broken code
- **Issue Categorization**: Identifies errors, warnings, and best practice suggestions
- **Real-time Feedback**: Instant analysis with detailed explanations

### Empathetic Support
- **Dual Explanation Modes**:
  - **Technical View**: Detailed technical analysis for developers
  - **Merchant View**: Plain-language explanations for non-technical users
- **Severity Levels**: Clear indication of critical vs. nice-to-have fixes
- **Contextual Guidance**: Explains not just what's wrong, but why it matters

### Common Issues Detected
- Missing `end` statements in Ruby blocks
- Unclosed Liquid tags
- Missing Output assignments
- Syntax errors and typos
- Naming convention violations
- Invalid Liquid filters
- And more!

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser to the URL shown (typically `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The build output will be in the `dist` directory.

## Usage

1. **Paste Your Code**: Copy your script or Liquid code into the input area
2. **Click "Debug Code"**: The AI will analyze your code in seconds
3. **Review Results**: See detected issues with severity levels
4. **Toggle Explanation Mode**: Switch between technical and merchant-friendly explanations
5. **Copy Fixed Code**: Use the corrected version directly

### Example Scenarios

**Scenario 1: Missing 'end' statement**
```ruby
Input.cart.line_items.each do |line_item|
  if line_item.variant.product.title == "Special Product"
    line_item.change_line_price(line_item.line_price * 0.9, message: "10% off!")
  # Missing 'end' here
```

The debugger will detect the missing `end` and provide the corrected code.

**Scenario 2: Unclosed Liquid tag**
```liquid
{% for product in collection.products %}
  <div class="product">
    <h3>{{ product.title }}</h3>
  </div>
<!-- Missing {% endfor %} -->
```

The tool identifies unclosed tags and explains the fix.

## Technology Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Analysis Engine**: Pattern matching + AI-ready architecture

## Future Enhancements

- Integration with Claude API for advanced AI analysis
- Support for more script types and languages
- Code snippet library with common patterns
- Real-time collaborative debugging
- Integration with various platforms for one-click deployment

## Architecture

```
src/
├── services/
│   └── debugger.ts       # Core analysis logic
├── types.ts              # TypeScript definitions
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles
```

### Extending the Debugger

The analysis engine in `src/services/debugger.ts` can be easily extended:

1. **Add new patterns**: Extend the `patterns` array with new issue detectors
2. **Custom categories**: Define new issue categories for better organization
3. **AI Integration**: Replace the pattern matching with AI API calls for more sophisticated analysis

Example of adding a new pattern:

```typescript
{
  pattern: /your-regex-here/,
  issue: 'Description of the issue',
  category: 'Category Name',
  severity: 'error' as const,
}
```

## Contributing

This is an agentic prototype for Siena. For production use:

1. Add comprehensive test coverage
2. Integrate with a production AI API (e.g., Anthropic's Claude)
3. Implement proper error handling and logging
4. Add user authentication if needed
5. Set up CI/CD pipelines

## License

Proprietary - Built for Siena

## Support

For questions or issues, please reach out to the Siena development team.

---

Built with empathy + technical reasoning for Siena
