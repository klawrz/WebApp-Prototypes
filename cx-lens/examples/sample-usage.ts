/**
 * Sample usage examples for the Merchant Experience Lens
 */

import { MerchantAnalyzer, ReportFormatter } from '../src/index.js';

async function basicAnalysis() {
  console.log('Running basic analysis...\n');

  const analyzer = new MerchantAnalyzer();
  const formatter = new ReportFormatter();

  const result = await analyzer.analyze({
    url: 'https://www.shopify.com',
    depth: 'quick'
  });

  if (result.success && result.reportCard) {
    console.log(formatter.format(result.reportCard));
  } else {
    console.error('Analysis failed:', result.error);
  }
}

async function jsonOutput() {
  console.log('Getting JSON output...\n');

  const analyzer = new MerchantAnalyzer();
  const formatter = new ReportFormatter();

  const result = await analyzer.analyze({
    url: 'https://www.shopify.com'
  });

  if (result.success && result.reportCard) {
    const jsonReport = formatter.formatJSON(result.reportCard);
    console.log(jsonReport);

    // You could save this to a file, send to an API, etc.
    // await fs.writeFile('report.json', jsonReport);
  }
}

async function batchAnalysis() {
  console.log('Running batch analysis on multiple stores...\n');

  const stores = [
    'https://www.allbirds.com',
    'https://www.gymshark.com',
    'https://www.fashionnova.com'
  ];

  const analyzer = new MerchantAnalyzer();

  for (const url of stores) {
    console.log(`\nAnalyzing ${url}...`);

    const result = await analyzer.analyze({ url });

    if (result.success && result.reportCard) {
      const { reportCard } = result;
      console.log(`  Overall Grade: ${reportCard.overallGrade} (${reportCard.overallScore}/100)`);
      console.log(`  Performance: ${reportCard.performance.grade}`);
      console.log(`  Accessibility: ${reportCard.accessibility.grade}`);
      console.log(`  High-priority blockers: ${reportCard.conversionBlockers.filter(b => b.severity === 'high').length}`);
    }
  }
}

async function focusedAnalysis() {
  console.log('Running focused analysis for specific insights...\n');

  const analyzer = new MerchantAnalyzer();
  const result = await analyzer.analyze({ url: 'https://www.shopify.com' });

  if (result.success && result.reportCard) {
    const { reportCard } = result;

    // Extract specific insights
    console.log('Conversion Optimization Opportunities:\n');

    const highSeverityBlockers = reportCard.conversionBlockers.filter(
      b => b.severity === 'high'
    );

    if (highSeverityBlockers.length > 0) {
      console.log('CRITICAL ISSUES:');
      highSeverityBlockers.forEach((blocker, i) => {
        console.log(`\n${i + 1}. ${blocker.description}`);
        console.log(`   Impact: ${blocker.impact}`);
        console.log(`   Fix: ${blocker.recommendation}`);
      });
    } else {
      console.log('✓ No critical conversion blockers detected!');
    }

    // Performance insights
    console.log('\n\nPerformance Insights:\n');
    const lcp = reportCard.performance.largestContentfulPaint;
    if (lcp > 2500) {
      console.log(`⚠️  LCP is ${(lcp / 1000).toFixed(2)}s - Aim for under 2.5s`);
    } else {
      console.log(`✓ LCP is excellent at ${(lcp / 1000).toFixed(2)}s`);
    }

    // Accessibility insights
    const criticalA11yIssues = reportCard.accessibility.issues.filter(
      i => i.severity === 'critical'
    );
    console.log(`\nAccessibility: ${criticalA11yIssues.length} critical issues`);
  }
}

// Run examples
if (import.meta.url === `file://${process.argv[1]}`) {
  const example = process.argv[2] || 'basic';

  switch (example) {
    case 'basic':
      await basicAnalysis();
      break;
    case 'json':
      await jsonOutput();
      break;
    case 'batch':
      await batchAnalysis();
      break;
    case 'focused':
      await focusedAnalysis();
      break;
    default:
      console.log('Available examples: basic, json, batch, focused');
  }
}
