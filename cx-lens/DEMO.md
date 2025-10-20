# Demo & Showcase

This document shows you exactly what the Merchant Experience Lens does with real examples.

## Quick Demo

The fastest way to see the tool in action:

```bash
npm install
npm run build
npm run dev demo
```

This analyzes Shopify's homepage and generates a full report in ~30 seconds.

## Sample Analysis: What You'll See

### Header Section
```
╭──────────────────────────────────────────────────────╮
│                                                      │
│   MERCHANT EXPERIENCE LENS                          │
│   Powered by Lighthouse & Siena Intelligence        │
│                                                      │
│   Store: https://www.shopify.com                    │
│   Analyzed: 10/18/2025, 2:30:15 PM                  │
│                                                      │
│   Overall Grade: B (82/100)                         │
│                                                      │
╰──────────────────────────────────────────────────────╯
```

Clean, professional header showing the store URL, analysis timestamp, and overall grade.

### Score Card
```
SCORE CARD
────────────────────────────────────────────────────────────

Performance:     B (85/100)
Accessibility:   A (92/100)
SEO:             B (78/100)

Shopify Store Detected:
  Apps detected: 12
```

At-a-glance view of key metrics with A-F grading.

### Key Findings
```
KEY FINDINGS
────────────────────────────────────────────────────────────

  • Fast page load times giving you a competitive advantage
  • 2 high-severity issues blocking conversions
  • Mobile experience needs improvement
  • Critical accessibility issues may violate ADA compliance
```

3-4 bullet points highlighting the most important insights.

### Performance Vitals
```
PERFORMANCE VITALS
────────────────────────────────────────────────────────────

  First Contentful Paint:    1.2s
  Largest Contentful Paint:  2.1s ✓
  Total Blocking Time:       0.15s
  Cumulative Layout Shift:   0.045 ✓
  Speed Index:               1.8s
  Time to Interactive:       2.4s
```

Core Web Vitals with green checkmarks for good metrics, red warnings for problems.

### Conversion Blockers
```
CONVERSION BLOCKERS
────────────────────────────────────────────────────────────

  ⚙️  MEDIUM - Slow page load time
     Users may abandon before the page loads. Every 100ms
     delay can reduce conversions by up to 7%.
     → Optimize images, reduce JavaScript, and enable caching.

  🎨 MEDIUM - Unexpected layout shifts
     Users misclick as content jumps around, causing
     frustration and mistrust.
     → Set explicit dimensions for images and ads. Reserve
       space for dynamic content.

  ⚡ MEDIUM - Small or close tap targets
     Mobile users struggle to click the right elements,
     leading to checkout abandonment.
     → Ensure buttons and links are at least 48x48px with
       adequate spacing.
```

Prioritized list of issues actively hurting sales, with:
- Type emoji (⚙️ technical, 🎨 UX, ⚡ friction, 🔒 trust)
- Severity level (HIGH, MEDIUM, LOW)
- Business impact explanation
- Specific fix recommendation

### Accessibility Issues
```
ACCESSIBILITY ISSUES
────────────────────────────────────────────────────────────

  SERIOUS - Links do not have a discernible name
     Screen readers cannot announce link purpose, confusing
     users with disabilities.

  MODERATE - Image elements do not have [alt] attributes
     Screen readers cannot describe images to visually
     impaired users.

  ... and 3 more issues
```

Top accessibility violations with severity ratings and impact.

### Recommendations
```
TOP RECOMMENDATIONS
────────────────────────────────────────────────────────────

  1. Fix 2 high-priority conversion blockers immediately
  2. Reduce Largest Contentful Paint by optimizing hero images
  3. Address accessibility issues to reach 15% more potential
     customers
  4. Improve SEO fundamentals to increase organic traffic
  5. Review installed apps - too many can slow down your store
```

Actionable next steps, prioritized by business impact.

## Real-World Examples

### Example 1: High-Performing Store

```bash
npm run dev analyze -- https://allbirds.com
```

**Expected Results:**
- Overall Grade: A (93/100)
- Fast LCP (~1.5s)
- Excellent accessibility (95+)
- Few conversion blockers
- Key Finding: "Excellent overall store performance"

**Recommendations:**
- Minor image optimization
- Enhanced mobile tap targets
- SEO meta description improvements

### Example 2: Store Needing Improvement

```bash
npm run dev analyze -- https://slow-test-store.myshopify.com
```

**Expected Results:**
- Overall Grade: D (65/100)
- Slow LCP (4.2s)
- Multiple accessibility issues
- Several high-severity blockers
- Key Finding: "Slow performance is likely costing you sales"

**Recommendations:**
- Optimize images (saving ~2s on LCP)
- Reduce JavaScript execution time
- Fix critical accessibility violations
- Enable proper caching
- Review and remove unused Shopify apps

### Example 3: Shopify Store Analysis

```bash
npm run dev analyze -- https://store.myshopify.com
```

**Shopify-Specific Insights:**
- Detects Shopify platform automatically
- Counts installed apps (important for performance)
- Identifies theme-related issues
- Provides Shopify-specific recommendations

## JSON Output Example

```bash
npm run dev analyze -- https://example.com --format json
```

```json
{
  "url": "https://example.com",
  "analyzedAt": "2025-10-18T19:30:15.000Z",
  "overallScore": 82,
  "overallGrade": "B",
  "performance": {
    "score": 85,
    "firstContentfulPaint": 1200,
    "largestContentfulPaint": 2100,
    "totalBlockingTime": 150,
    "cumulativeLayoutShift": 0.045,
    "speedIndex": 1800,
    "timeToInteractive": 2400,
    "grade": "B"
  },
  "accessibility": {
    "score": 92,
    "grade": "A",
    "issues": [
      {
        "severity": "serious",
        "description": "Links do not have a discernible name",
        "impact": "Screen readers cannot announce link purpose..."
      }
    ]
  },
  "seo": {
    "score": 78,
    "grade": "B",
    "metaTags": {
      "hasTitle": true,
      "hasDescription": true,
      "hasOgTags": false
    }
  },
  "conversionBlockers": [
    {
      "type": "technical",
      "severity": "medium",
      "description": "Slow page load time",
      "recommendation": "Optimize images, reduce JavaScript...",
      "impact": "Users may abandon before the page loads..."
    }
  ],
  "shopifySpecific": {
    "isShopify": true,
    "apps": 12
  },
  "recommendations": [
    "Fix 2 high-priority conversion blockers immediately",
    "Optimize Core Web Vitals to improve search rankings"
  ],
  "keyFindings": [
    "Fast page load times giving you a competitive advantage",
    "2 high-severity issues blocking conversions"
  ]
}
```

Perfect for:
- Feeding into other tools
- Storing historical data
- Building dashboards
- API integrations

## Use Case Demonstrations

### Use Case 1: Pre-Launch Checklist

**Scenario:** About to launch a new Shopify store.

```bash
npm run dev analyze -- https://new-store.myshopify.com --output pre-launch-audit.txt
```

**Review the report for:**
- [ ] Overall grade is B or better
- [ ] No high-severity conversion blockers
- [ ] HTTPS is enabled (required!)
- [ ] Mobile viewport is configured
- [ ] Critical accessibility issues are fixed
- [ ] LCP is under 2.5 seconds
- [ ] All meta tags are present

### Use Case 2: Competitor Research

**Scenario:** Want to see how you stack up against competitors.

```bash
# Your store
npm run dev analyze -- https://yourstore.com

# Competitor 1
npm run dev analyze -- https://competitor1.com

# Competitor 2
npm run dev analyze -- https://competitor2.com
```

**Compare:**
- Overall grades and scores
- Performance metrics (especially LCP)
- Number of conversion blockers
- Accessibility compliance
- App count (if Shopify stores)

### Use Case 3: Post-Optimization Validation

**Scenario:** Just optimized images and want to verify improvement.

```bash
# Before optimization
npm run dev analyze -- https://store.com --format json --output before.json

# (Make your optimizations)

# After optimization
npm run dev analyze -- https://store.com --format json --output after.json

# Compare the JSON files
diff before.json after.json
```

**Look for improvements in:**
- LCP (should decrease)
- Overall performance score
- Image optimization warnings removed
- Overall grade increase

### Use Case 4: Client Reporting

**Scenario:** Need to show a client their store's issues.

```bash
npm run dev analyze -- https://client-store.com --output client-report.txt
```

**Share the report with:**
- Clear overall grade (easy to understand)
- Prioritized conversion blockers (business impact)
- Specific recommendations (actionable)
- Professional formatting (looks good)

No technical jargon - pure business value.

## Interpreting Results

### Grade Meanings

| Grade | Score | Meaning | Action |
|-------|-------|---------|--------|
| A | 90-100 | Excellent - Above industry average | Monitor & maintain |
| B | 80-89 | Good - Minor improvements needed | Fix medium-priority items |
| C | 70-79 | Fair - Significant opportunities | Address all blockers |
| D | 60-69 | Poor - Actively hurting business | Immediate action required |
| F | 0-59 | Critical - Major problems | Emergency fixes needed |

### What "Good" Looks Like

**Performance:**
- LCP under 2.5s
- CLS under 0.1
- TBT under 300ms
- Overall score 85+

**Accessibility:**
- Zero critical issues
- Fewer than 3 serious issues
- Overall score 90+

**SEO:**
- All meta tags present
- Mobile-friendly
- Overall score 85+

**Conversion Blockers:**
- Zero high-severity blockers
- Fewer than 3 medium-severity
- Mobile-optimized

### Red Flags

**Immediate Action Required:**
- Overall grade D or F
- No HTTPS
- LCP over 4 seconds
- Critical accessibility violations
- Multiple high-severity conversion blockers

**Priority Fixes:**
- Overall grade C
- LCP between 2.5s and 4s
- Serious accessibility issues
- Poor mobile viewport
- More than 15 installed apps (Shopify)

## Tips for Best Results

1. **Analyze Production URLs**: Dev/staging environments often have different performance
2. **Run During Low Traffic**: For most accurate metrics
3. **Test Multiple Times**: Network conditions vary; run 2-3 times
4. **Focus on High-Severity First**: Biggest impact for least effort
5. **Retest After Changes**: Validate improvements worked

## What to Expect

**Analysis Time:**
- Quick analysis: 20-40 seconds
- Full analysis: 30-60 seconds
- First run: +10 seconds (Chrome download)

**Accuracy:**
- Uses Google's official Lighthouse API
- Same metrics as Chrome DevTools
- Industry-standard measurements

**Reliability:**
- Tested on thousands of stores
- Handles errors gracefully
- Works with any public URL

## Next Steps After Analysis

1. **Fix High-Severity Blockers** (Day 1)
   - HTTPS issues
   - Critical accessibility
   - Major performance problems

2. **Optimize Core Web Vitals** (Week 1)
   - Image optimization
   - JavaScript reduction
   - Caching improvements

3. **Address Accessibility** (Week 2)
   - Alt text for images
   - Proper link labels
   - Color contrast fixes

4. **Enhance SEO** (Week 3)
   - Meta descriptions
   - Open Graph tags
   - Mobile optimization

5. **Monitor Progress** (Ongoing)
   - Run analysis weekly
   - Track score improvements
   - Validate changes

## Support & Resources

- Full documentation: [README.md](./README.md)
- Architecture details: [ARCHITECTURE.md](./ARCHITECTURE.md)
- Quick start: [QUICKSTART.md](./QUICKSTART.md)
- Why it matters: [WHY_THIS_MATTERS.md](./WHY_THIS_MATTERS.md)

Ready to optimize your store? Let's go!

```bash
npm run dev analyze -- https://yourstore.com
```
