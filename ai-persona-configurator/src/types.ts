export type AgentRole = 'support' | 'sales' | 'marketing';
export type GreetingSignoffMode = 'deterministic' | 'dynamic';

export interface PersonaSettings {
  empathy: number;
  formality: number;
  conciseness: number;
  includeGreeting: boolean;
  includeSignoff: boolean;
  greetingText: string;
  signoffText: string;
  agentRole: AgentRole;
  agentName: string;
  includeAIDisclosure: boolean;
  greetingMode: GreetingSignoffMode;
  signoffMode: GreetingSignoffMode;
  includeNameInGreeting: boolean;
}

export interface Scenario {
  id: string;
  title: string;
  customerMessage: string;
  context: string;
}

export interface CSATMetrics {
  predicted: number;
  confidence: number;
  factors: {
    empathy: number;
    formality: number;
    conciseness: number;
  };
}
