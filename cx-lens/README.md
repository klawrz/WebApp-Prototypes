# CX Lens

> Analyze store customer experience quality and generate actionable report cards

A powerful diagnostic tool that analyzes ecommerce stores for performance, accessibility, SEO, and conversion optimization opportunities. Built to demonstrate deep customer understanding and technical capability.

## What It Does

CX Lens takes any store URL and provides:

- **Performance Analysis**: Core Web Vitals, page speed metrics, and technical performance scores
- **Accessibility Audit**: WCAG compliance issues and recommendations to reach more customers
- **Conversion Blocker Detection**: Identifies UX friction, trust issues, and technical problems that hurt sales
- **SEO Analysis**: Meta tags, mobile-friendliness, and search optimization opportunities
- **Platform-Specific Insights**: Theme detection, app count, and platform-specific recommendations
- **Report Card**: Easy-to-understand A-F grading with actionable next steps

## Key Features

This tool demonstrates:

1. **Deep Customer Empathy**: Understanding what drives conversions and customer satisfaction
2. **Technical Excellence**: Integration with real APIs (Lighthouse) and comprehensive analysis
3. **Customer-Facing Diagnostics**: Building tools that help businesses understand and improve their operations
4. **Data-Driven Insights**: Converting raw metrics into actionable business recommendations

## Installation

```bash
npm install
npm run build
```

## Usage

### CLI Commands

**Analyze a store:**
```bash
npm run analyze -- https://example.myshopify.com
```

**Run demo analysis:**
```bash
npm run demo
```

**Save report to file:**
```bash
cx-lens analyze https://store.com --output report.txt
```

**JSON output:**
```bash
cx-lens analyze https://store.com --format json --output report.json
```

### Programmatic Usage

```typescript
import { MerchantAnalyzer, ReportFormatter } from 'cx-lens';

const analyzer = new MerchantAnalyzer();
const formatter = new ReportFormatter();

const result = await analyzer.analyze({
  url: 'https://example.myshopify.com',
  depth: 'full'
});

if (result.success && result.reportCard) {
  console.log(formatter.format(result.reportCard));
}
```

## What Gets Analyzed

### Performance Metrics
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- Total Blocking Time (TBT)
- Cumulative Layout Shift (CLS)
- Speed Index
- Time to Interactive (TTI)

### Conversion Blockers
- **Trust Issues**: HTTPS, security warnings, certificate problems
- **Friction Points**: Small tap targets, poor mobile UX, confusing navigation
- **Technical Problems**: Slow load times, layout shifts, broken images
- **UX Issues**: Accessibility barriers, unclear CTAs, poor mobile optimization

### Accessibility
- WCAG compliance issues
- Screen reader compatibility
- Color contrast problems
- Keyboard navigation
- ARIA labels and semantic HTML

### SEO
- Meta tags (title, description, Open Graph)
- Mobile-friendliness
- Crawlability and indexing
- Structured data

## Report Card Output

The tool generates a beautiful, color-coded report with:

- **Overall Grade**: A-F score based on weighted metrics
- **Score Card**: Individual grades for performance, accessibility, and SEO
- **Key Findings**: 3-4 critical insights about the store
- **Performance Vitals**: Detailed Core Web Vitals metrics
- **Conversion Blockers**: Prioritized list of issues hurting sales
- **Accessibility Issues**: Top 5 problems with severity ratings
- **Top Recommendations**: Actionable next steps prioritized by impact

## Example Output

```
╭──────────────────────────────────────────────────────╮
│                                                      │
│   MERCHANT EXPERIENCE LENS                          │
│   Powered by Lighthouse & Siena Intelligence        │
│                                                      │
│   Store: https://example.myshopify.com              │
│   Analyzed: 1/18/2025, 12:00:00 PM                  │
│                                                      │
│   Overall Grade: B (82/100)                         │
│                                                      │
╰──────────────────────────────────────────────────────╯

SCORE CARD
────────────────────────────────────────────────────────────

Performance:     B (85/100)
Accessibility:   A (92/100)
SEO:             B (78/100)

KEY FINDINGS
────────────────────────────────────────────────────────────

  • Fast page load times giving you a competitive advantage
  • 2 high-severity issues blocking conversions
  • Mobile experience needs improvement

CONVERSION BLOCKERS
────────────────────────────────────────────────────────────

  ⚙️  MEDIUM - Slow page load time
     Users may abandon before the page loads...
     → Optimize images, reduce JavaScript, enable caching

  🎨 MEDIUM - Unexpected layout shifts
     Users misclick as content jumps around...
     → Set explicit dimensions for images and ads

TOP RECOMMENDATIONS
────────────────────────────────────────────────────────────

  1. Reduce Largest Contentful Paint by optimizing hero images
  2. Fix 2 high-priority conversion blockers immediately
  3. Improve SEO fundamentals to increase organic traffic
```

## Technical Architecture

- **TypeScript**: Type-safe, maintainable code
- **Lighthouse**: Google's performance and quality auditing tool
- **Puppeteer**: Headless Chrome for real browser testing
- **Commander**: CLI framework
- **Chalk & Boxen**: Beautiful terminal output
- **Ora**: Loading spinners and progress indication

## Future Enhancements

- [ ] Store comparison mode (analyze multiple stores side-by-side)
- [ ] Historical tracking (monitor improvements over time)
- [ ] Shopify app detection and performance impact analysis
- [ ] Competitive benchmarking against industry averages
- [ ] AI-powered recommendations using Claude
- [ ] Integration with Shopify Admin API for deeper insights
- [ ] Custom scoring weights based on store type
- [ ] PDF report generation
- [ ] Scheduled monitoring and alerts

## Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Run built version
npm start
```

## Why This Showcases Siena Fit

**Merchant-First Thinking**: Every metric is translated into business impact. Not just "LCP is 3.2s" but "slow load times are costing you sales."

**Conversion Focus**: The tool specifically identifies conversion blockers - the UX and technical issues that prevent customers from buying.

**Real API Integration**: Uses actual Lighthouse API with live data, not mock results. This is production-ready diagnostic capability.

**Customer Empathy**: Helps merchants understand complex technical metrics through clear grading, plain English explanations, and prioritized recommendations.

**Scalable Architecture**: Built with TypeScript, proper separation of concerns, and extensibility in mind. Ready to evolve into a full diagnostic suite.

## Author

Built by Adam Traversy to demonstrate merchant understanding and technical capability for Siena.

## License

MIT
