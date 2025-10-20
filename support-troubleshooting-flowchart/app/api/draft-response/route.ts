import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { TroubleshootingFlow } from '@/types';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: NextRequest) {
  try {
    const body: TroubleshootingFlow = await request.json();

    const prompt = `You are a customer support agent responding to a customer ticket. Based on the troubleshooting flow below, draft a helpful, empathetic response to the merchant.

Ticket: ${body.ticket}
Root Cause: ${body.rootCause}

Troubleshooting Steps:
${Object.values(body.steps).map((step: any, idx: number) =>
  `${idx + 1}. ${step.question}\n   Explanation: ${step.explanation}${step.resolution ? `\n   Resolution: ${step.resolution}` : ''}`
).join('\n\n')}

Write a response that:
1. Acknowledges their issue with empathy
2. Explains the diagnostic steps they should take in a clear, merchant-friendly way
3. Provides actionable next steps
4. Maintains a supportive, professional tone
5. Is concise but thorough (2-3 paragraphs)

Do not include a subject line or greeting - just the body of the response.`;

    const message = await anthropic.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ response: responseText });
  } catch (error) {
    console.error('Error drafting response:', error);
    return NextResponse.json(
      { error: 'Failed to draft response' },
      { status: 500 }
    );
  }
}
