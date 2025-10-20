import Anthropic from '@anthropic-ai/sdk';
import { TroubleshootingFlow, TicketInput, DiagnosticStep } from '@/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

const SYSTEM_PROMPT = `You are an expert customer experience (CX) troubleshooting agent. Your role is to analyze support tickets and create structured diagnostic flows.

When given a support ticket, you should:
1. Identify the core issue
2. Create a logical tree of diagnostic steps
3. Include clear explanations for why each step matters
4. Show empathy and understanding of customer frustration
5. Provide actionable resolution steps

Return your response as a JSON object with this structure:
{
  "rootCause": "brief analysis of the likely issue",
  "steps": {
    "step1": {
      "id": "step1",
      "question": "Check if X is configured correctly?",
      "explanation": "Why this step is important",
      "category": "investigation|verification|resolution",
      "nextSteps": {
        "yes": "step2",
        "no": "step3"
      }
    }
  },
  "startStepId": "step1"
}

Make the flow comprehensive but not overwhelming (5-10 steps max). Include terminal nodes with resolution instructions.`;

export async function generateTroubleshootingFlow(
  ticketInput: TicketInput
): Promise<TroubleshootingFlow> {
  const userMessage = `
Support Ticket: ${ticketInput.description}
${ticketInput.customerContext ? `\nCustomer Context: ${ticketInput.customerContext}` : ''}
${ticketInput.previousAttempts ? `\nPrevious Attempts: ${ticketInput.previousAttempts}` : ''}

Please create a diagnostic troubleshooting flow for this issue.`;

  const message = await anthropic.messages.create({
    model: 'claude-3-haiku-20240307',
    max_tokens: 4096,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: userMessage,
      },
    ],
  });

  const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

  // Extract JSON from response (handle potential markdown code blocks)
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('Failed to parse AI response');
  }

  const flowData = JSON.parse(jsonMatch[0]);

  // Generate Mermaid diagram
  const mermaidDiagram = generateMermaidDiagram(flowData.steps, flowData.startStepId);

  return {
    ticket: ticketInput.description,
    rootCause: flowData.rootCause,
    startStepId: flowData.startStepId,
    steps: flowData.steps,
    mermaidDiagram,
  };
}

function generateMermaidDiagram(
  steps: Record<string, DiagnosticStep>,
  startStepId: string
): string {
  // Helper function to sanitize node IDs (avoid reserved keywords)
  const sanitizeNodeId = (id: string): string => {
    const reservedKeywords = ['end', 'start', 'graph', 'subgraph', 'click', 'call', 'style', 'class', 'classDef', 'direction'];
    const lowerCaseId = id.toLowerCase();
    if (reservedKeywords.includes(lowerCaseId)) {
      return `node_${id}`;
    }
    return id;
  };

  let diagram = 'graph TD\n';

  // Sanitize start step ID
  const sanitizedStartId = sanitizeNodeId(startStepId);

  // Add start node
  diagram += `  START([Customer Issue]) --> ${sanitizedStartId}\n`;

  // Add all steps
  Object.values(steps).forEach((step) => {
    const sanitizedStepId = sanitizeNodeId(step.id);

    // Truncate long text for better visualization
    const questionText = step.question.length > 50
      ? step.question.substring(0, 47) + '...'
      : step.question;

    // Different shapes based on category
    let nodeShape = '';
    if (step.resolution) {
      nodeShape = `${sanitizedStepId}[["✓ ${questionText}"]]`; // Double border for resolution
    } else if (step.category === 'investigation') {
      nodeShape = `${sanitizedStepId}{"${questionText}"}`;  // Diamond for questions
    } else {
      nodeShape = `${sanitizedStepId}["${questionText}"]`; // Rectangle for verification
    }

    diagram += `  ${nodeShape}\n`;

    // Add edges with better styling using thick arrows for visibility
    if (step.nextSteps.yes) {
      const sanitizedYesId = sanitizeNodeId(step.nextSteps.yes);
      diagram += `  ${sanitizedStepId} ===>|"  ✓ YES  "| ${sanitizedYesId}\n`;
    }
    if (step.nextSteps.no) {
      const sanitizedNoId = sanitizeNodeId(step.nextSteps.no);
      diagram += `  ${sanitizedStepId} ===>|"  ✗ NO  "| ${sanitizedNoId}\n`;
    }

    // If this is a resolution step, add an end node
    if (step.resolution && !step.nextSteps.yes && !step.nextSteps.no) {
      diagram += `  ${sanitizedStepId} --> END${sanitizedStepId}([Resolved])\n`;
      diagram += `  style END${sanitizedStepId} fill:#22c55e,stroke:#86efac,stroke-width:2px,color:#fff\n`;
    }
  });

  // Add styling with better contrast for dark theme
  diagram += '\n  style START fill:#6366f1,stroke:#a5b4fc,stroke-width:2px,color:#fff\n';
  Object.values(steps).forEach((step) => {
    const sanitizedStepId = sanitizeNodeId(step.id);
    if (step.resolution) {
      diagram += `  style ${sanitizedStepId} fill:#22c55e,stroke:#86efac,stroke-width:2px,color:#fff\n`;
    } else if (step.category === 'investigation') {
      diagram += `  style ${sanitizedStepId} fill:#f59e0b,stroke:#fcd34d,stroke-width:2px,color:#000\n`;
    } else {
      diagram += `  style ${sanitizedStepId} fill:#3b82f6,stroke:#93c5fd,stroke-width:2px,color:#fff\n`;
    }
    // Add click event to scroll to the step (keep original ID for anchor link)
    diagram += `  click ${sanitizedStepId} "#${step.id}" "Jump to step details"\n`;
  });

  return diagram;
}
