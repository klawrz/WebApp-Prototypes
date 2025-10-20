export interface DiagnosticStep {
  id: string;
  question: string;
  explanation: string;
  nextSteps: {
    yes?: string; // ID of next step if yes
    no?: string; // ID of next step if no
  };
  resolution?: string; // If this is a terminal node with a solution
  category: 'investigation' | 'verification' | 'resolution';
}

export interface TroubleshootingFlow {
  ticket: string;
  rootCause: string;
  startStepId: string;
  steps: Record<string, DiagnosticStep>;
  mermaidDiagram: string;
}

export interface TicketInput {
  description: string;
  customerContext?: string;
  previousAttempts?: string;
}
