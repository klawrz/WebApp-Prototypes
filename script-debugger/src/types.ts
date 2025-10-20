export interface DebugResult {
  hasIssues: boolean;
  issues: Issue[];
  correctedCode: string;
  technicalExplanation: string;
  merchantExplanation: string;
}

export interface Issue {
  line?: number;
  severity: 'error' | 'warning' | 'info';
  message: string;
  category: string;
}

export type AnalysisStatus = 'idle' | 'analyzing' | 'complete' | 'error';
