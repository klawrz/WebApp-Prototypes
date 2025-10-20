'use client';

import { useState } from 'react';
import TicketForm from '@/components/TicketForm';
import FlowVisualization from '@/components/FlowVisualization';
import { TroubleshootingFlow, TicketInput } from '@/types';

export default function Home() {
  const [flow, setFlow] = useState<TroubleshootingFlow | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (ticketInput: TicketInput) => {
    setIsLoading(true);
    setError(null);
    setFlow(null);

    try {
      const response = await fetch('/api/generate-flow', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(ticketInput),
      });

      if (!response.ok) {
        throw new Error('Failed to generate flow');
      }

      const data = await response.json();
      setFlow(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Support Troubleshooting Flowchart</h1>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-purple-300">Empathy + Technical Reasoning</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Input Section */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
            <TicketForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          {/* Error Display */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
              <p className="text-red-300">
                <span className="font-semibold">Error:</span> {error}
              </p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-12 text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-2 border-white/30 border-t-white mb-4"></div>
              <p className="text-purple-300">Analyzing ticket and generating diagnostic flow...</p>
            </div>
          )}

          {/* Results */}
          {flow && !isLoading && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <FlowVisualization flow={flow} />
            </div>
          )}

          {/* Info Section */}
          {!flow && !isLoading && (
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-8">
              <h2 className="text-2xl font-semibold text-white mb-4">How it works</h2>
              <div className="space-y-4 text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Enter Support Ticket</h3>
                    <p>Provide the customer issue description and any relevant context</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">AI Analysis</h3>
                    <p>Claude analyzes the ticket and creates a logical diagnostic tree</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Visual Flow Map</h3>
                    <p>Get a structured flow with steps, explanations, and resolution paths</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-purple-300/70">
            Built with empathy + technical reasoning. Perfect for supporting customers.
          </p>
        </div>
      </main>
    </div>
  );
}
