# 👋 START HERE

**You've found the Merchant Experience Lens** - a tool that analyzes ecommerce stores and generates actionable "Merchant Report Cards."

## What Is This?

Input: `https://yourstore.com`

Output: A comprehensive report card with:
- **Overall A-F Grade** (like school)
- **Performance Metrics** (Core Web Vitals)
- **Conversion Blockers** (issues hurting sales)
- **Actionable Recommendations** (what to fix first)

All in merchant-friendly language focused on business impact.

## 30-Second Quick Start

```bash
npm install
npm run build
npm run dev demo
```

You'll see a full report card in ~30 seconds.

## What Makes This Special?

### Not This:
```
Performance: 85/100
Largest Contentful Paint: 3.2s
```

### But This:
```
Overall Grade: B (82/100)

CONVERSION BLOCKERS
  ⚙️  MEDIUM - Slow page load time
     Users may abandon before the page loads.
     Every 100ms delay can reduce conversions by 7%.
     → Optimize images, reduce JavaScript, enable caching
```

**Translation:** Technical metrics → Business impact → Specific fix

## Who Is This For?

**Built for the Siena application** to demonstrate:
1. Deep merchant understanding
2. Conversion-first thinking
3. Building customer-facing diagnostic tools
4. Translating technical data into business value

**But also useful for:**
- Merchants wanting to optimize stores
- Agencies doing client audits
- Developers learning Lighthouse
- Anyone curious about ecommerce UX

## Project Structure

```
├── src/                          # Source code
│   ├── analyzer/                 # Core analysis engine
│   ├── formatter/                # Report formatting
│   ├── cli.ts                    # Command-line interface
│   └── types.ts                  # TypeScript definitions
├── examples/                     # Code examples
├── README.md                     # Full documentation
├── GETTING_STARTED.md           # Step-by-step setup
├── QUICKSTART.md                # 5-minute guide
├── DEMO.md                      # Usage examples
├── ARCHITECTURE.md              # Technical deep dive
├── WHY_THIS_MATTERS.md         # Siena relevance
└── PROJECT_SUMMARY.md          # Executive summary
```

## Where to Go Next?

**Choose your path:**

### 🚀 I want to use it
→ [GETTING_STARTED.md](./GETTING_STARTED.md)
- Install & run in 5 minutes
- Step-by-step first analysis
- Troubleshooting help

### 📚 I want to understand it
→ [README.md](./README.md)
- What it does & why
- Feature breakdown
- Installation & usage
- Architecture overview

### 💡 I want to see examples
→ [DEMO.md](./DEMO.md)
- Sample reports
- Real-world use cases
- Before/after examples
- Interpretation guide

### 🔧 I want technical details
→ [ARCHITECTURE.md](./ARCHITECTURE.md)
- System design
- Data flow
- Scoring algorithm
- Extension points

### 🎯 I want the Siena context
→ [WHY_THIS_MATTERS.md](./WHY_THIS_MATTERS.md)
- Why this project matters
- Merchant empathy examples
- Relevance to Siena
- What it demonstrates

### ⚡ I want the quick version
→ [QUICKSTART.md](./QUICKSTART.md)
- 5-minute getting started
- Common use cases
- Best practices
- Performance benchmarks

### 📊 I want the executive summary
→ [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)
- 30-second pitch
- Key features
- Technical highlights
- Business value

## Quick Commands Reference

```bash
# Setup
npm install              # Install dependencies
npm run build           # Compile TypeScript

# Usage
npm run dev demo                              # Run demo
npm run dev analyze -- URL                    # Analyze store
npm run dev analyze -- URL --output FILE      # Save report
npm run dev analyze -- URL --format json      # JSON output

# Development
npm run dev             # Run CLI in dev mode
npm start              # Run compiled version
```

## Key Features at a Glance

✅ **Real Lighthouse API** - Not mocked data, production-ready
✅ **Comprehensive Analysis** - Performance, accessibility, SEO, conversion
✅ **Merchant-Friendly** - Business impact, not tech jargon
✅ **A-F Grading** - Instantly understandable
✅ **Prioritized Recommendations** - What to fix first
✅ **Shopify Detection** - Platform-specific insights
✅ **Beautiful Output** - Terminal colors, boxes, emojis
✅ **Flexible Usage** - CLI or programmatic API
✅ **JSON Export** - Machine-readable output
✅ **Well-Documented** - 6 comprehensive guides

## Sample Output Preview

```
╭──────────────────────────────────────────────────╮
│   MERCHANT EXPERIENCE LENS                      │
│   Powered by Lighthouse & Siena Intelligence    │
│                                                  │
│   Overall Grade: B (82/100)                     │
╰──────────────────────────────────────────────────╯

SCORE CARD
Performance:     B (85/100)
Accessibility:   A (92/100)
SEO:             B (78/100)

KEY FINDINGS
  • Fast page load times giving you advantage
  • 2 high-severity issues blocking conversions
  • Mobile experience needs improvement

CONVERSION BLOCKERS
  ⚙️  MEDIUM - Slow page load time
     → Optimize images, reduce JavaScript

  🎨 MEDIUM - Unexpected layout shifts
     → Set explicit dimensions for images

TOP RECOMMENDATIONS
  1. Fix 2 high-priority conversion blockers
  2. Optimize Core Web Vitals for SEO
  3. Address accessibility issues
```

## Technology Stack

- **TypeScript** - Type-safe code
- **Lighthouse** - Google's auditing API
- **Puppeteer** - Headless Chrome
- **Commander** - CLI framework
- **Chalk/Boxen** - Beautiful terminal output

## Time to Value

- **Setup:** 2 minutes (`npm install && npm run build`)
- **First analysis:** 30 seconds (`npm run dev demo`)
- **Understanding:** 5 minutes (read QUICKSTART.md)
- **Mastery:** 30 minutes (read all docs)

## Status

✅ **Production-ready** - Can be used today
✅ **Well-tested** - Manual testing complete
✅ **Fully documented** - 6 comprehensive guides
✅ **Extensible** - Easy to add features
✅ **Type-safe** - Full TypeScript coverage

## The Point

This tool shows I understand:
- **Merchants** - What they care about (sales, not metrics)
- **Conversion** - What drives purchases vs abandonment
- **Diagnostics** - How to surface actionable insights
- **Product** - How to build complete, documented tools

The same skills Siena needs to help merchants succeed.

## Let's Go!

**Fastest path:**

1. Run the demo
   ```bash
   npm install && npm run build && npm run dev demo
   ```

2. Analyze your store
   ```bash
   npm run dev analyze -- https://yourstore.com
   ```

3. Read the context
   ```bash
   cat WHY_THIS_MATTERS.md
   ```

**Or jump straight to whatever interests you most** using the guide above.

---

**Questions?** Check the documentation files listed above.

**Ready?** Pick your path and dive in!

🚀 Built with merchant success in mind.
