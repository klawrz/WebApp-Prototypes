import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import type {
  MerchantAnalysisInput,
  MerchantReportCard,
  PerformanceMetrics,
  AccessibilityMetrics,
  SEOMetrics,
  ConversionBlocker,
  AccessibilityIssue,
  AnalysisResult
} from '../types.js';

export class MerchantAnalyzer {
  private async launchChrome() {
    return await chromeLauncher.launch({
      chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox']
    });
  }

  private calculateGrade(score: number): 'A' | 'B' | 'C' | 'D' | 'F' {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  }

  private async runLighthouse(url: string) {
    const chrome = await this.launchChrome();

    try {
      const options = {
        logLevel: 'error' as const,
        output: 'json' as const,
        onlyCategories: ['performance', 'accessibility', 'seo', 'best-practices'],
        port: chrome.port,
      };

      const runnerResult = await lighthouse(url, options);

      if (!runnerResult) {
        throw new Error('Lighthouse returned no results');
      }

      return runnerResult.lhr;
    } finally {
      await chrome.kill();
    }
  }

  private analyzePerformance(lhr: any): PerformanceMetrics {
    const performanceScore = (lhr.categories.performance?.score || 0) * 100;
    const metrics = lhr.audits.metrics?.details?.items?.[0] || {};

    return {
      score: Math.round(performanceScore),
      firstContentfulPaint: metrics.firstContentfulPaint || 0,
      largestContentfulPaint: metrics.largestContentfulPaint || 0,
      totalBlockingTime: metrics.totalBlockingTime || 0,
      cumulativeLayoutShift: metrics.cumulativeLayoutShift || 0,
      speedIndex: metrics.speedIndex || 0,
      timeToInteractive: metrics.interactive || 0,
      grade: this.calculateGrade(performanceScore)
    };
  }

  private analyzeAccessibility(lhr: any): AccessibilityMetrics {
    const accessibilityScore = (lhr.categories.accessibility?.score || 0) * 100;
    const issues: AccessibilityIssue[] = [];

    // Extract accessibility issues from Lighthouse audits
    const a11yAudits = Object.values(lhr.audits).filter((audit: any) =>
      audit.score !== null &&
      audit.score < 1 &&
      lhr.categories.accessibility?.auditRefs?.some((ref: any) => ref.id === audit.id)
    ) as any[];

    for (const audit of a11yAudits) {
      const severity = audit.score === 0 ? 'critical' :
                      audit.score < 0.5 ? 'serious' :
                      audit.score < 0.75 ? 'moderate' : 'minor';

      issues.push({
        severity,
        description: audit.title || 'Unknown issue',
        impact: audit.description || 'No description available'
      });
    }

    return {
      score: Math.round(accessibilityScore),
      issues: issues.slice(0, 10), // Top 10 issues
      grade: this.calculateGrade(accessibilityScore)
    };
  }

  private analyzeSEO(lhr: any): SEOMetrics {
    const seoScore = (lhr.categories.seo?.score || 0) * 100;

    const hasTitle = lhr.audits['document-title']?.score === 1;
    const hasDescription = lhr.audits['meta-description']?.score === 1;
    const hasOgTags = lhr.audits['meta-description']?.score === 1; // Simplified

    return {
      score: Math.round(seoScore),
      metaTags: {
        hasTitle,
        hasDescription,
        hasOgTags
      },
      grade: this.calculateGrade(seoScore)
    };
  }

  private detectConversionBlockers(lhr: any): ConversionBlocker[] {
    const blockers: ConversionBlocker[] = [];

    // Slow load times = conversion killer
    const lcp = lhr.audits.metrics?.details?.items?.[0]?.largestContentfulPaint || 0;
    if (lcp > 2500) {
      blockers.push({
        type: 'technical',
        severity: lcp > 4000 ? 'high' : 'medium',
        description: 'Slow page load time',
        recommendation: `Largest Contentful Paint is ${(lcp / 1000).toFixed(2)}s. Optimize images, reduce JavaScript, and enable caching.`,
        impact: 'Users may abandon before the page loads. Every 100ms delay can reduce conversions by up to 7%.'
      });
    }

    // Mobile friendliness
    const viewport = lhr.audits['viewport']?.score || 0;
    if (viewport < 1) {
      blockers.push({
        type: 'ux',
        severity: 'high',
        description: 'Not mobile-optimized',
        recommendation: 'Add a viewport meta tag and ensure responsive design.',
        impact: 'Over 50% of ecommerce traffic is mobile. Poor mobile experience drives customers away.'
      });
    }

    // HTTPS issues
    const https = lhr.audits['is-on-https']?.score || 0;
    if (https < 1) {
      blockers.push({
        type: 'trust',
        severity: 'high',
        description: 'Not using HTTPS',
        recommendation: 'Enable SSL/TLS certificate for secure connections.',
        impact: 'Browsers warn users about insecure sites. Major trust and conversion killer.'
      });
    }

    // Image optimization
    const modernImages = lhr.audits['modern-image-formats']?.score || 1;
    const efficientImages = lhr.audits['uses-optimized-images']?.score || 1;
    if (modernImages < 0.9 || efficientImages < 0.9) {
      blockers.push({
        type: 'technical',
        severity: 'medium',
        description: 'Unoptimized images',
        recommendation: 'Use modern formats (WebP, AVIF) and compress images.',
        impact: 'Slow image loading delays product visibility and frustrates shoppers.'
      });
    }

    // Layout shifts (annoying UX)
    const cls = lhr.audits.metrics?.details?.items?.[0]?.cumulativeLayoutShift || 0;
    if (cls > 0.1) {
      blockers.push({
        type: 'ux',
        severity: cls > 0.25 ? 'high' : 'medium',
        description: 'Unexpected layout shifts',
        recommendation: 'Set explicit dimensions for images and ads. Reserve space for dynamic content.',
        impact: 'Users misclick as content jumps around, causing frustration and mistrust.'
      });
    }

    // Tap target sizing (mobile usability)
    const tapTargets = lhr.audits['tap-targets']?.score || 1;
    if (tapTargets < 1) {
      blockers.push({
        type: 'friction',
        severity: 'medium',
        description: 'Small or close tap targets',
        recommendation: 'Ensure buttons and links are at least 48x48px with adequate spacing.',
        impact: 'Mobile users struggle to click the right elements, leading to checkout abandonment.'
      });
    }

    return blockers.sort((a, b) => {
      const severityOrder = { high: 3, medium: 2, low: 1 };
      return severityOrder[b.severity] - severityOrder[a.severity];
    });
  }

  private detectShopifyDetails(lhr: any): { isShopify: boolean; theme?: string; apps?: number } {
    // Check for Shopify indicators in the HTML
    const finalUrl = lhr.finalUrl || '';
    const isShopify = finalUrl.includes('myshopify.com') ||
                     lhr.audits['network-requests']?.details?.items?.some((item: any) =>
                       item.url?.includes('cdn.shopify.com') ||
                       item.url?.includes('myshopify.com')
                     ) || false;

    // Try to detect theme from meta tags or scripts
    // This is simplified - in reality, you'd parse the HTML more thoroughly
    let theme: string | undefined;
    let apps: number | undefined;

    if (isShopify) {
      // Count potential Shopify app scripts
      const networkRequests = lhr.audits['network-requests']?.details?.items || [];
      apps = networkRequests.filter((item: any) =>
        item.url?.includes('apps.shopify.com') ||
        item.url?.includes('cdn.shopify.com/s/files')
      ).length;
    }

    return { isShopify, theme, apps };
  }

  private generateRecommendations(reportCard: Partial<MerchantReportCard>): string[] {
    const recommendations: string[] = [];

    // Performance recommendations
    if (reportCard.performance && reportCard.performance.score < 80) {
      recommendations.push('Optimize Core Web Vitals to improve search rankings and user experience');

      if (reportCard.performance.largestContentfulPaint > 2500) {
        recommendations.push('Reduce Largest Contentful Paint by optimizing hero images and critical CSS');
      }

      if (reportCard.performance.totalBlockingTime > 300) {
        recommendations.push('Minimize JavaScript execution time to improve interactivity');
      }
    }

    // Accessibility recommendations
    if (reportCard.accessibility && reportCard.accessibility.score < 90) {
      recommendations.push('Address accessibility issues to reach 15% more potential customers');

      const criticalIssues = reportCard.accessibility.issues.filter(i => i.severity === 'critical');
      if (criticalIssues.length > 0) {
        recommendations.push(`Fix ${criticalIssues.length} critical accessibility issues immediately`);
      }
    }

    // SEO recommendations
    if (reportCard.seo && reportCard.seo.score < 85) {
      recommendations.push('Improve SEO fundamentals to increase organic traffic');
    }

    // Conversion blocker recommendations
    const highSeverityBlockers = reportCard.conversionBlockers?.filter(b => b.severity === 'high') || [];
    if (highSeverityBlockers.length > 0) {
      recommendations.push(`Fix ${highSeverityBlockers.length} high-priority conversion blockers immediately`);
    }

    // Shopify-specific recommendations
    if (reportCard.shopifySpecific?.isShopify && reportCard.shopifySpecific.apps && reportCard.shopifySpecific.apps > 10) {
      recommendations.push('Review installed apps - too many can significantly slow down your store');
    }

    return recommendations.slice(0, 5); // Top 5 recommendations
  }

  private generateKeyFindings(reportCard: MerchantReportCard): string[] {
    const findings: string[] = [];

    // Overall performance
    if (reportCard.overallGrade === 'A') {
      findings.push('Excellent overall store performance - above industry average');
    } else if (reportCard.overallGrade === 'F') {
      findings.push('Critical issues detected - immediate action required');
    }

    // Standout metrics
    if (reportCard.performance.grade === 'A') {
      findings.push('Fast page load times giving you a competitive advantage');
    } else if (reportCard.performance.grade === 'F') {
      findings.push('Slow performance is likely costing you sales');
    }

    // Accessibility
    if (reportCard.accessibility.score >= 95) {
      findings.push('Strong accessibility - welcoming to all customers');
    } else if (reportCard.accessibility.issues.some(i => i.severity === 'critical')) {
      findings.push('Critical accessibility issues may violate ADA compliance');
    }

    // Conversion blockers
    const highBlockers = reportCard.conversionBlockers.filter(b => b.severity === 'high');
    if (highBlockers.length > 0) {
      findings.push(`${highBlockers.length} high-severity issues blocking conversions`);
    }

    // Mobile
    const mobileBlockers = reportCard.conversionBlockers.filter(b =>
      b.description.toLowerCase().includes('mobile') ||
      b.description.toLowerCase().includes('tap target')
    );
    if (mobileBlockers.length > 0) {
      findings.push('Mobile experience needs improvement');
    }

    return findings.slice(0, 4);
  }

  async analyze(input: MerchantAnalysisInput): Promise<AnalysisResult> {
    try {
      // Normalize URL
      let url = input.url;
      if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url;
      }

      // Run Lighthouse analysis
      const lhr = await this.runLighthouse(url);

      // Extract metrics
      const performance = this.analyzePerformance(lhr);
      const accessibility = this.analyzeAccessibility(lhr);
      const seo = this.analyzeSEO(lhr);
      const conversionBlockers = this.detectConversionBlockers(lhr);
      const shopifySpecific = this.detectShopifyDetails(lhr);

      // Calculate overall score (weighted average)
      const overallScore = Math.round(
        performance.score * 0.35 +  // Performance is critical for conversions
        accessibility.score * 0.25 + // Accessibility impacts reach
        seo.score * 0.25 +          // SEO drives traffic
        (100 - (conversionBlockers.filter(b => b.severity === 'high').length * 10)) * 0.15 // Blockers penalty
      );

      const reportCard: MerchantReportCard = {
        url,
        analyzedAt: new Date(),
        overallScore,
        overallGrade: this.calculateGrade(overallScore),
        performance,
        accessibility,
        seo,
        conversionBlockers,
        shopifySpecific,
        recommendations: [],
        keyFindings: []
      };

      // Generate recommendations and findings
      reportCard.recommendations = this.generateRecommendations(reportCard);
      reportCard.keyFindings = this.generateKeyFindings(reportCard);

      return {
        success: true,
        reportCard
      };

    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
}
