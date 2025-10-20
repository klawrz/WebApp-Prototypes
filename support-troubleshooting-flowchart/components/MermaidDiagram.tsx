'use client';

import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

interface MermaidDiagramProps {
  chart: string;
}

export default function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      securityLevel: 'loose',
      flowchart: {
        useMaxWidth: true,
        htmlLabels: true,
        curve: 'basis',
      },
    });
  }, []);

  useEffect(() => {
    if (containerRef.current && chart) {
      const renderDiagram = async () => {
        try {
          const id = `mermaid-${Date.now()}`;
          const { svg } = await mermaid.render(id, chart);
          if (containerRef.current) {
            containerRef.current.innerHTML = svg;

            // Style edge labels after rendering
            setTimeout(() => {
              if (containerRef.current) {
                const labels = containerRef.current.querySelectorAll('.edgeLabel');
                labels.forEach((label) => {
                  const text = label.textContent?.trim() || '';
                  const span = label.querySelector('span');
                  const rect = label.querySelector('rect');

                  if (span) {
                    // Add padding and styling to span
                    span.style.padding = '6px 16px';
                    span.style.borderRadius = '8px';
                    span.style.fontWeight = '700';
                    span.style.fontSize = '14px';
                    span.style.display = 'inline-block';
                    span.style.minWidth = '60px';
                    span.style.textAlign = 'center';
                    span.style.lineHeight = '1';
                    span.style.verticalAlign = 'middle';

                    if (text.includes('YES') || text.includes('✓')) {
                      // Green styling for YES
                      span.style.backgroundColor = '#22c55e';
                      span.style.color = '#ffffff';
                      span.style.border = '2px solid #86efac';
                      span.textContent = 'YES';
                    } else if (text.includes('NO') || text.includes('✗')) {
                      // Red styling for NO
                      span.style.backgroundColor = '#ef4444';
                      span.style.color = '#ffffff';
                      span.style.border = '2px solid #fca5a5';
                      span.textContent = 'NO';
                    }
                  }

                  // Hide the background rect to remove the container
                  if (rect) {
                    rect.style.display = 'none';
                  }

                  // Style the parent label container
                  const foreignObject = label.querySelector('foreignObject');
                  if (foreignObject) {
                    foreignObject.style.overflow = 'visible';
                  }
                });
              }
            }, 100);
          }
        } catch (error) {
          console.error('Error rendering mermaid diagram:', error);
          if (containerRef.current) {
            containerRef.current.innerHTML = `<div class="text-red-500">Error rendering diagram: ${error}</div>`;
          }
        }
      };
      renderDiagram();
    }
  }, [chart]);

  return (
    <div className="w-full overflow-auto bg-slate-900 rounded-lg p-4 border border-purple-500/30">
      <div ref={containerRef} className="flex justify-center" />
    </div>
  );
}
