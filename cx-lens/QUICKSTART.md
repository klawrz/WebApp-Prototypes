# Quick Start Guide

Get up and running with Merchant Experience Lens in under 5 minutes.

## Installation

```bash
# Install dependencies
npm install

# Build the project
npm run build
```

## Your First Analysis

### Option 1: CLI Demo

The fastest way to see the tool in action:

```bash
npm run dev demo
```

This will analyze Shopify's homepage and show you a full report card.

### Option 2: Analyze Any Store

```bash
npm run dev analyze -- https://yourstore.myshopify.com
```

or

```bash
npm run dev analyze -- https://example.com
```

The tool automatically adds `https://` if you forget it.

## Understanding Your Report

### Overall Grade (A-F)

Your store gets an overall grade based on:
- **35% Performance**: How fast your store loads
- **25% Accessibility**: How usable for all customers
- **25% SEO**: How discoverable in search
- **15% Conversion Blockers**: Critical issues hurting sales

### Score Card

See individual grades for:
- **Performance**: Page speed and Core Web Vitals
- **Accessibility**: WCAG compliance and usability
- **SEO**: Search optimization basics

### Key Findings

3-4 critical insights about your store, like:
- "Slow performance is likely costing you sales"
- "Strong accessibility - welcoming to all customers"
- "3 high-severity issues blocking conversions"

### Performance Vitals

Detailed metrics that matter:
- **LCP (Largest Contentful Paint)**: Should be < 2.5s
- **CLS (Cumulative Layout Shift)**: Should be < 0.1
- **TBT (Total Blocking Time)**: Should be < 300ms

### Conversion Blockers

The most valuable part - issues actively hurting your sales:

- **Trust Issues** 🔒: HTTPS, security, credibility problems
- **Friction Points** ⚡: UX issues making checkout harder
- **Technical Problems** ⚙️: Speed, broken features, errors
- **UX Issues** 🎨: Design and usability problems

Each blocker includes:
- **Severity**: High, medium, or low priority
- **Impact**: How it affects your business
- **Recommendation**: Exactly what to fix

### Top Recommendations

5 prioritized action items to improve your store, ordered by impact.

## Advanced Usage

### Save Report to File

```bash
npm run dev analyze -- https://store.com --output report.txt
```

### JSON Output (for APIs/automation)

```bash
npm run dev analyze -- https://store.com --format json --output report.json
```

### Programmatic Usage

```typescript
import { MerchantAnalyzer, ReportFormatter } from './src/index.js';

const analyzer = new MerchantAnalyzer();
const result = await analyzer.analyze({
  url: 'https://yourstore.com'
});

if (result.success) {
  const formatter = new ReportFormatter();
  console.log(formatter.format(result.reportCard));
}
```

## Common Use Cases

### 1. Pre-Launch Store Audit

```bash
npm run dev analyze -- https://yourstore.myshopify.com --output pre-launch-audit.txt
```

Review all conversion blockers before going live.

### 2. Competitor Analysis

```bash
npm run dev analyze -- https://competitor1.com
npm run dev analyze -- https://competitor2.com
```

See how you stack up against competitors.

### 3. Post-Update Validation

```bash
# Before update
npm run dev analyze -- https://store.com --output before.json --format json

# After update
npm run dev analyze -- https://store.com --output after.json --format json

# Compare the scores
```

### 4. Client Reports

```bash
npm run dev analyze -- https://client-store.com --output client-report.txt
```

Share the beautiful formatted report with clients.

## What to Focus On First

1. **Fix High-Severity Conversion Blockers**: These are actively costing you sales
2. **Optimize LCP if > 2.5s**: Slow load times kill conversions
3. **Address Critical Accessibility Issues**: Reach 15% more customers
4. **Enable HTTPS**: Essential for trust and SEO

## Interpreting Grades

- **A (90-100)**: Excellent - above industry standard
- **B (80-89)**: Good - room for improvement
- **C (70-79)**: Fair - significant opportunities
- **D (60-69)**: Poor - actively hurting business
- **F (0-59)**: Critical - immediate action required

## Performance Benchmarks

| Metric | Good | Needs Work | Poor |
|--------|------|------------|------|
| LCP | < 2.5s | 2.5s - 4.0s | > 4.0s |
| FID | < 100ms | 100ms - 300ms | > 300ms |
| CLS | < 0.1 | 0.1 - 0.25 | > 0.25 |
| Overall Score | > 90 | 70 - 90 | < 70 |

## Troubleshooting

### "Analysis failed" Error

- Check the URL is correct and publicly accessible
- Ensure you have internet connection
- Try adding `https://` explicitly

### Slow Analysis

- First run takes longer (downloads Chrome)
- Subsequent runs are faster
- Full analysis takes 30-60 seconds per store

### Permission Errors

On Linux/Mac, you may need to allow Chrome execution:
```bash
chmod +x node_modules/puppeteer/.local-chromium/*/chrome-*/chrome
```

## Next Steps

- Read the full [README.md](./README.md) for architecture details
- Check [examples/sample-usage.ts](./examples/sample-usage.ts) for code examples
- Run analyses on multiple stores to compare
- Track improvements over time

## Tips for Best Results

1. **Analyze Production URLs**: Use your live store, not dev/staging
2. **Run During Low Traffic**: For accurate performance metrics
3. **Check Mobile Too**: Many issues are mobile-specific
4. **Prioritize High-Severity**: Fix critical blockers first
5. **Re-analyze After Changes**: Validate improvements

## Support

Issues or questions? Check the [README](./README.md) or review the source code in `src/`.

Built with merchant success in mind. Happy optimizing!
