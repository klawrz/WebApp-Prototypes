export interface MerchantAnalysisInput {
  url: string;
  depth?: 'quick' | 'full';
}

export interface PerformanceMetrics {
  score: number;
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  totalBlockingTime: number;
  cumulativeLayoutShift: number;
  speedIndex: number;
  timeToInteractive: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
}

export interface AccessibilityMetrics {
  score: number;
  issues: AccessibilityIssue[];
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
}

export interface AccessibilityIssue {
  severity: 'critical' | 'serious' | 'moderate' | 'minor';
  description: string;
  element?: string;
  impact: string;
}

export interface ConversionBlocker {
  type: 'trust' | 'friction' | 'technical' | 'ux';
  severity: 'high' | 'medium' | 'low';
  description: string;
  recommendation: string;
  impact: string;
}

export interface SEOMetrics {
  score: number;
  metaTags: {
    hasTitle: boolean;
    hasDescription: boolean;
    hasOgTags: boolean;
  };
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
}

export interface MerchantReportCard {
  url: string;
  analyzedAt: Date;
  overallScore: number;
  overallGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  performance: PerformanceMetrics;
  accessibility: AccessibilityMetrics;
  seo: SEOMetrics;
  conversionBlockers: ConversionBlocker[];
  shopifySpecific: {
    isShopify: boolean;
    theme?: string;
    apps?: number;
  };
  recommendations: string[];
  keyFindings: string[];
}

export interface AnalysisResult {
  success: boolean;
  reportCard?: MerchantReportCard;
  error?: string;
}
