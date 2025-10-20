import chalk from 'chalk';
import boxen from 'boxen';
import type { MerchantReportCard, ConversionBlocker } from '../types.js';

export class ReportFormatter {
  private getGradeColor(grade: string): (text: string) => string {
    switch (grade) {
      case 'A': return chalk.green.bold;
      case 'B': return chalk.blue.bold;
      case 'C': return chalk.yellow.bold;
      case 'D': return chalk.hex('#FFA500').bold; // Orange
      case 'F': return chalk.red.bold;
      default: return chalk.white;
    }
  }

  private getSeverityColor(severity: string): (text: string) => string {
    switch (severity) {
      case 'high':
      case 'critical': return chalk.red.bold;
      case 'medium':
      case 'serious': return chalk.yellow.bold;
      case 'low':
      case 'moderate':
      case 'minor': return chalk.blue;
      default: return chalk.white;
    }
  }

  private formatMetricValue(value: number, unit: string = ''): string {
    if (unit === 's') {
      return `${(value / 1000).toFixed(2)}s`;
    }
    return `${value}${unit}`;
  }

  private renderHeader(reportCard: MerchantReportCard): string {
    const gradeColor = this.getGradeColor(reportCard.overallGrade);

    const header = [
      '',
      chalk.bold.white('MERCHANT EXPERIENCE LENS'),
      chalk.gray('Powered by Lighthouse & Siena Intelligence'),
      '',
      chalk.white(`Store: ${chalk.cyan(reportCard.url)}`),
      chalk.white(`Analyzed: ${chalk.gray(reportCard.analyzedAt.toLocaleString())}`),
      '',
      gradeColor(`Overall Grade: ${reportCard.overallGrade} (${reportCard.overallScore}/100)`),
      ''
    ].join('\n');

    return boxen(header, {
      padding: 1,
      margin: 1,
      borderStyle: 'round',
      borderColor: 'cyan'
    });
  }

  private renderScoreCard(reportCard: MerchantReportCard): string {
    const perfColor = this.getGradeColor(reportCard.performance.grade);
    const a11yColor = this.getGradeColor(reportCard.accessibility.grade);
    const seoColor = this.getGradeColor(reportCard.seo.grade);

    const lines = [
      chalk.bold.white('SCORE CARD'),
      chalk.gray('─'.repeat(60)),
      '',
      `${chalk.white('Performance:')}     ${perfColor(reportCard.performance.grade)} ${chalk.gray(`(${reportCard.performance.score}/100)`)}`,
      `${chalk.white('Accessibility:')}   ${a11yColor(reportCard.accessibility.grade)} ${chalk.gray(`(${reportCard.accessibility.score}/100)`)}`,
      `${chalk.white('SEO:')}             ${seoColor(reportCard.seo.grade)} ${chalk.gray(`(${reportCard.seo.score}/100)`)}`,
      ''
    ];

    if (reportCard.shopifySpecific.isShopify) {
      lines.push(chalk.white('Shopify Store Detected:'));
      if (reportCard.shopifySpecific.apps) {
        lines.push(chalk.gray(`  Apps detected: ${reportCard.shopifySpecific.apps}`));
      }
      lines.push('');
    }

    return lines.join('\n');
  }

  private renderPerformanceDetails(reportCard: MerchantReportCard): string {
    const perf = reportCard.performance;
    const lines = [
      chalk.bold.white('PERFORMANCE VITALS'),
      chalk.gray('─'.repeat(60)),
      '',
      `  ${chalk.white('First Contentful Paint:')}    ${this.formatMetricValue(perf.firstContentfulPaint, 's')}`,
      `  ${chalk.white('Largest Contentful Paint:')}  ${this.formatMetricValue(perf.largestContentfulPaint, 's')} ${perf.largestContentfulPaint > 2500 ? chalk.red('⚠') : chalk.green('✓')}`,
      `  ${chalk.white('Total Blocking Time:')}       ${this.formatMetricValue(perf.totalBlockingTime, 's')}`,
      `  ${chalk.white('Cumulative Layout Shift:')}   ${perf.cumulativeLayoutShift.toFixed(3)} ${perf.cumulativeLayoutShift > 0.1 ? chalk.red('⚠') : chalk.green('✓')}`,
      `  ${chalk.white('Speed Index:')}               ${this.formatMetricValue(perf.speedIndex, 's')}`,
      `  ${chalk.white('Time to Interactive:')}       ${this.formatMetricValue(perf.timeToInteractive, 's')}`,
      ''
    ];

    return lines.join('\n');
  }

  private renderKeyFindings(reportCard: MerchantReportCard): string {
    if (reportCard.keyFindings.length === 0) return '';

    const lines = [
      chalk.bold.white('KEY FINDINGS'),
      chalk.gray('─'.repeat(60)),
      ''
    ];

    reportCard.keyFindings.forEach(finding => {
      lines.push(`  ${chalk.cyan('•')} ${finding}`);
    });

    lines.push('');
    return lines.join('\n');
  }

  private renderConversionBlockers(blockers: ConversionBlocker[]): string {
    if (blockers.length === 0) {
      return [
        chalk.bold.white('CONVERSION BLOCKERS'),
        chalk.gray('─'.repeat(60)),
        '',
        chalk.green('  ✓ No major conversion blockers detected!'),
        ''
      ].join('\n');
    }

    const lines = [
      chalk.bold.white('CONVERSION BLOCKERS'),
      chalk.gray('─'.repeat(60)),
      ''
    ];

    blockers.forEach((blocker, index) => {
      const severityLabel = this.getSeverityColor(blocker.severity)(blocker.severity.toUpperCase());
      const typeEmoji = blocker.type === 'trust' ? '🔒' :
                       blocker.type === 'friction' ? '⚡' :
                       blocker.type === 'technical' ? '⚙️' : '🎨';

      lines.push(`  ${typeEmoji} ${severityLabel} - ${chalk.white.bold(blocker.description)}`);
      lines.push(`     ${chalk.gray(blocker.impact)}`);
      lines.push(`     ${chalk.blue('→')} ${blocker.recommendation}`);
      if (index < blockers.length - 1) lines.push('');
    });

    lines.push('');
    return lines.join('\n');
  }

  private renderAccessibilityIssues(reportCard: MerchantReportCard): string {
    const { accessibility } = reportCard;

    if (accessibility.issues.length === 0) {
      return [
        chalk.bold.white('ACCESSIBILITY'),
        chalk.gray('─'.repeat(60)),
        '',
        chalk.green('  ✓ No major accessibility issues detected!'),
        ''
      ].join('\n');
    }

    const lines = [
      chalk.bold.white('ACCESSIBILITY ISSUES'),
      chalk.gray('─'.repeat(60)),
      ''
    ];

    const topIssues = accessibility.issues.slice(0, 5);
    topIssues.forEach((issue, index) => {
      const severityLabel = this.getSeverityColor(issue.severity)(issue.severity.toUpperCase());
      lines.push(`  ${severityLabel} - ${issue.description}`);
      lines.push(`     ${chalk.gray(issue.impact)}`);
      if (index < topIssues.length - 1) lines.push('');
    });

    if (accessibility.issues.length > 5) {
      lines.push('');
      lines.push(chalk.gray(`  ... and ${accessibility.issues.length - 5} more issues`));
    }

    lines.push('');
    return lines.join('\n');
  }

  private renderRecommendations(reportCard: MerchantReportCard): string {
    if (reportCard.recommendations.length === 0) return '';

    const lines = [
      chalk.bold.white('TOP RECOMMENDATIONS'),
      chalk.gray('─'.repeat(60)),
      ''
    ];

    reportCard.recommendations.forEach((rec, index) => {
      lines.push(`  ${chalk.green(`${index + 1}.`)} ${rec}`);
    });

    lines.push('');
    return lines.join('\n');
  }

  private renderFooter(): string {
    return boxen(
      [
        chalk.bold.white('Need help optimizing your store?'),
        '',
        chalk.gray('This analysis shows opportunities to improve customer experience,'),
        chalk.gray('reduce cart abandonment, and increase conversions.'),
        '',
        chalk.cyan('Built with Siena intelligence for merchant success.')
      ].join('\n'),
      {
        padding: 1,
        margin: { top: 1, bottom: 1, left: 0, right: 0 },
        borderStyle: 'round',
        borderColor: 'gray'
      }
    );
  }

  format(reportCard: MerchantReportCard): string {
    const sections = [
      this.renderHeader(reportCard),
      this.renderScoreCard(reportCard),
      this.renderKeyFindings(reportCard),
      this.renderPerformanceDetails(reportCard),
      this.renderConversionBlockers(reportCard.conversionBlockers.slice(0, 5)),
      this.renderAccessibilityIssues(reportCard),
      this.renderRecommendations(reportCard),
      this.renderFooter()
    ];

    return sections.join('\n');
  }

  formatJSON(reportCard: MerchantReportCard): string {
    return JSON.stringify(reportCard, null, 2);
  }
}
