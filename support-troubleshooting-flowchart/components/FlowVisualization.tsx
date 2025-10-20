'use client';

import { useEffect, useState } from 'react';
import { TroubleshootingFlow, DiagnosticStep } from '@/types';
import MermaidDiagram from './MermaidDiagram';

interface FlowVisualizationProps {
  flow: TroubleshootingFlow;
}

export default function FlowVisualization({ flow }: FlowVisualizationProps) {
  const [draftedResponse, setDraftedResponse] = useState<string | null>(null);
  const [isDraftingResponse, setIsDraftingResponse] = useState(false);
  const [showResponse, setShowResponse] = useState(false);
  const [copiedResponse, setCopiedResponse] = useState(false);

  const handleDraftResponse = async () => {
    setIsDraftingResponse(true);
    setShowResponse(true);

    try {
      const response = await fetch('/api/draft-response', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(flow),
      });

      if (!response.ok) {
        throw new Error('Failed to draft response');
      }

      const data = await response.json();
      setDraftedResponse(data.response);
    } catch (error) {
      console.error('Error drafting response:', error);
      setDraftedResponse('Failed to generate response. Please try again.');
    } finally {
      setIsDraftingResponse(false);
    }
  };

  const handleCopyResponse = async () => {
    if (draftedResponse) {
      await navigator.clipboard.writeText(draftedResponse);
      setCopiedResponse(true);
      setTimeout(() => setCopiedResponse(false), 2000);
    }
  };
  // Handle hash changes to highlight the targeted step
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        // Remove highlight from all steps
        document.querySelectorAll('.highlight-step').forEach(el => {
          el.classList.remove('highlight-step');
        });

        // Add highlight to the targeted step
        const element = document.querySelector(hash);
        if (element) {
          element.classList.add('highlight-step');
          // Don't remove the highlight - keep it permanent
        }
      }
    };

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    // Also run on mount in case hash is already present
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Summary Section */}
      <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-xl font-semibold text-purple-300">Issue Analysis</h2>
          <button
            onClick={handleDraftResponse}
            disabled={isDraftingResponse}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 text-white font-medium rounded-lg transition-colors cursor-pointer text-sm"
          >
            {isDraftingResponse ? 'Drafting...' : 'Draft Merchant Response'}
          </button>
        </div>
        <p className="text-slate-300">
          <span className="font-medium text-white">Ticket:</span> {flow.ticket}
        </p>
        <p className="text-slate-300 mt-2">
          <span className="font-medium text-white">Root Cause Analysis:</span> {flow.rootCause}
        </p>
      </div>

      {/* Drafted Response Section */}
      {showResponse && (
        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-blue-300">Drafted Merchant Response</h2>
            {draftedResponse && (
              <button
                onClick={handleCopyResponse}
                className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-blue-300 rounded-lg transition-colors text-sm font-medium cursor-pointer"
              >
                {copiedResponse ? 'Copied!' : 'Copy Response'}
              </button>
            )}
          </div>
          {isDraftingResponse ? (
            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-5 h-5 border-2 border-blue-400/30 border-t-blue-400 rounded-full animate-spin"></div>
              <span>Generating response...</span>
            </div>
          ) : (
            <div className="bg-slate-900/50 rounded-lg p-4 border border-blue-500/20">
              <p className="text-slate-200 whitespace-pre-line leading-relaxed">{draftedResponse}</p>
            </div>
          )}
        </div>
      )}

      {/* Diagram Section */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-4">Diagnostic Flow Map</h2>
        <MermaidDiagram chart={flow.mermaidDiagram} />
      </div>

      {/* Step Details Section */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-4">Detailed Steps</h2>
        <div className="space-y-4">
          {Object.values(flow.steps).map((step: DiagnosticStep, index) => (
            <div
              key={step.id}
              id={step.id}
              className={`border rounded-lg p-5 scroll-mt-6 ${
                step.category === 'resolution'
                  ? 'bg-green-500/10 border-green-500/30'
                  : step.category === 'investigation'
                  ? 'bg-yellow-500/10 border-yellow-500/30'
                  : 'bg-blue-500/10 border-blue-500/30'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold text-slate-400">
                      STEP {index + 1}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-medium ${
                        step.category === 'resolution'
                          ? 'bg-green-500 text-white'
                          : step.category === 'investigation'
                          ? 'bg-yellow-500 text-slate-900'
                          : 'bg-blue-500 text-white'
                      }`}
                    >
                      {step.category.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {step.question}
                  </h3>
                  <p className="text-slate-300 mb-3">{step.explanation}</p>

                  {step.resolution && (
                    <div className="bg-slate-900/50 border border-green-500/30 rounded p-3 mt-3">
                      <p className="font-medium text-green-300 mb-1">Resolution:</p>
                      <p className="text-slate-300">{step.resolution}</p>
                    </div>
                  )}

                  {(step.nextSteps.yes || step.nextSteps.no) && (
                    <div className="mt-3 flex gap-3 text-sm">
                      {step.nextSteps.yes && (
                        <a
                          href={`#${step.nextSteps.yes}`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 border border-green-500/40 hover:border-green-500/60 text-green-300 rounded-lg transition-all cursor-pointer font-medium"
                        >
                          <span>✓ Yes →</span>
                          <span className="text-green-400">{step.nextSteps.yes}</span>
                        </a>
                      )}
                      {step.nextSteps.no && (
                        <a
                          href={`#${step.nextSteps.no}`}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 hover:border-red-500/60 text-red-300 rounded-lg transition-all cursor-pointer font-medium"
                        >
                          <span>✗ No →</span>
                          <span className="text-red-400">{step.nextSteps.no}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
