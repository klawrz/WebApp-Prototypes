# Getting Started with Merchant Experience Lens

Welcome! This guide will get you from zero to analyzing stores in under 5 minutes.

## Prerequisites

You need:
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Internet connection** (for Lighthouse API)

Check your versions:
```bash
node --version  # Should be 18 or higher
npm --version   # Should be 8 or higher
```

## Installation (2 minutes)

### Step 1: Install dependencies
```bash
npm install
```

This installs:
- Lighthouse (analysis engine)
- Chrome Launcher (headless browser)
- CLI tools (commander, chalk, ora, boxen)
- TypeScript and build tools

**First time?** This may take 2-3 minutes as it downloads Chromium.

### Step 2: Build the project
```bash
npm run build
```

This compiles TypeScript to JavaScript. Takes ~10 seconds.

**Success looks like:**
```
✓ Compiled successfully
```

## Your First Analysis (30 seconds)

### Option 1: Run the Demo
```bash
npm run dev demo
```

This analyzes Shopify's homepage. You'll see:
- Loading spinner
- Full report card in ~30 seconds
- Overall grade, metrics, conversion blockers, recommendations

**This is the fastest way to see what the tool does.**

### Option 2: Analyze Any Store
```bash
npm run dev analyze -- https://example.com
```

Replace `example.com` with any store URL:
- `https://yourstore.myshopify.com`
- `https://allbirds.com`
- `https://gymshark.com`

**Tip:** You can omit `https://` - the tool adds it automatically:
```bash
npm run dev analyze -- example.com
```

## Understanding Your First Report

### 1. Header
```
╭────────────────────────────────────╮
│   MERCHANT EXPERIENCE LENS        │
│   Overall Grade: B (82/100)       │
╰────────────────────────────────────╯
```

Your store's overall performance grade (A is best, F is worst).

### 2. Score Card
```
Performance:     B (85/100)
Accessibility:   A (92/100)
SEO:             B (78/100)
```

Individual grades for key metrics.

### 3. Key Findings
```
• Fast page load times giving you advantage
• 2 high-severity issues blocking conversions
• Mobile experience needs improvement
```

The most important insights at a glance.

### 4. Conversion Blockers
```
⚙️  MEDIUM - Slow page load time
   Users may abandon before the page loads...
   → Optimize images, reduce JavaScript
```

Issues actively hurting your sales, with specific fixes.

### 5. Top Recommendations
```
1. Fix 2 high-priority conversion blockers
2. Optimize Core Web Vitals for better SEO
3. Address accessibility to reach 15% more customers
```

What to fix first, prioritized by impact.

## Common First-Time Questions

### "How long does analysis take?"
- 20-40 seconds per store
- First run: +10 seconds (Chrome setup)
- Subsequent runs: faster

### "Can I analyze any URL?"
Yes! Any publicly accessible website:
- Shopify stores
- WooCommerce stores
- Custom ecommerce sites
- Any website (not just stores)

### "Is this accurate?"
Yes - uses Google's official Lighthouse API, the same tool as Chrome DevTools.

### "What do the grades mean?"
- **A (90-100)**: Excellent - above industry average
- **B (80-89)**: Good - minor improvements needed
- **C (70-79)**: Fair - significant opportunities
- **D (60-69)**: Poor - actively hurting business
- **F (0-59)**: Critical - immediate action required

### "What should I fix first?"
1. High-severity conversion blockers
2. Performance issues (if LCP > 2.5s)
3. Critical accessibility issues
4. SEO basics (meta tags, mobile)

## Next Steps

### 1. Try Different Stores
```bash
# Your store
npm run dev analyze -- https://yourstore.com

# A competitor
npm run dev analyze -- https://competitor.com

# A high-performing store
npm run dev analyze -- https://allbirds.com
```

Compare the results!

### 2. Save a Report
```bash
npm run dev analyze -- https://store.com --output report.txt
```

Creates `report.txt` with the full analysis.

### 3. Get JSON Output
```bash
npm run dev analyze -- https://store.com --format json
```

Perfect for:
- Saving to databases
- Building dashboards
- API integrations
- Automated monitoring

### 4. Explore Examples
```bash
cd examples
cat sample-usage.ts
```

See how to use the tool programmatically.

## Troubleshooting

### "npm install" fails
**Problem:** Missing Node.js or wrong version

**Fix:**
```bash
node --version  # Must be 18+
```
Download latest from [nodejs.org](https://nodejs.org/)

### "Analysis failed" error
**Problem:** URL not accessible or invalid

**Fix:**
- Ensure URL is publicly accessible (not behind login)
- Check spelling
- Try adding `https://` explicitly
- Test the URL in a browser first

### "Command not found: merchant-lens"
**Problem:** Trying to use `merchant-lens` directly (not installed globally)

**Fix:** Use `npm run dev analyze --` instead:
```bash
npm run dev analyze -- https://store.com
```

Or install globally:
```bash
npm run build
npm link
merchant-lens analyze https://store.com
```

### Very slow first run
**Expected!** First run downloads Chromium (~100MB). Subsequent runs are much faster.

### Permission errors (Linux/Mac)
**Problem:** Chrome can't execute

**Fix:**
```bash
chmod +x node_modules/puppeteer/.local-chromium/*/chrome-*/chrome
```

## Quick Reference

### Commands
| Command | What It Does |
|---------|--------------|
| `npm install` | Install dependencies |
| `npm run build` | Compile TypeScript |
| `npm run dev demo` | Run demo analysis |
| `npm run dev analyze -- URL` | Analyze a store |
| `npm start` | Run compiled version |

### Options
| Option | What It Does | Example |
|--------|--------------|---------|
| `--output FILE` | Save to file | `--output report.txt` |
| `--format FORMAT` | Output format | `--format json` |
| `--depth DEPTH` | Analysis depth | `--depth full` |

### File Locations
| File | Purpose |
|------|---------|
| `src/` | Source code |
| `dist/` | Compiled code (after build) |
| `examples/` | Usage examples |
| `*.md` | Documentation |

## What to Read Next

Depending on your goal:

**Want to use the tool?**
→ [QUICKSTART.md](./QUICKSTART.md) - Common use cases

**Want to understand output?**
→ [DEMO.md](./DEMO.md) - Detailed examples

**Want to understand the code?**
→ [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical details

**Want to understand the value?**
→ [WHY_THIS_MATTERS.md](./WHY_THIS_MATTERS.md) - Business context

**Want full details?**
→ [README.md](./README.md) - Complete documentation

## Tips for Success

1. **Start with the demo** - See it work before analyzing your own stores
2. **Test multiple stores** - Compare high vs low performers
3. **Save your reports** - Track improvements over time
4. **Focus on high-severity** - Fix critical issues first
5. **Re-test after changes** - Validate improvements

## Get Help

- Review documentation in `*.md` files
- Check examples in `examples/`
- Read source code in `src/`
- Test with demo: `npm run dev demo`

## You're Ready!

You now know enough to:
- ✅ Run the demo
- ✅ Analyze any store
- ✅ Interpret results
- ✅ Save reports
- ✅ Troubleshoot issues

Let's analyze your first store:

```bash
npm run dev analyze -- https://yourstore.com
```

Happy optimizing!
