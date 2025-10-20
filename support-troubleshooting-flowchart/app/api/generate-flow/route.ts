import { NextRequest, NextResponse } from 'next/server';
import { generateTroubleshootingFlow } from '@/lib/ai-troubleshooter';
import { TicketInput } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: TicketInput = await request.json();

    if (!body.description) {
      return NextResponse.json(
        { error: 'Ticket description is required' },
        { status: 400 }
      );
    }

    const flow = await generateTroubleshootingFlow(body);

    return NextResponse.json(flow);
  } catch (error) {
    console.error('Error generating flow:', error);
    return NextResponse.json(
      { error: 'Failed to generate troubleshooting flow' },
      { status: 500 }
    );
  }
}
