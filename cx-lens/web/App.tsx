import { useState } from 'react';
import { AlertCircle, CheckCircle, Search, Sparkles, TrendingUp, Zap, Shield, Eye, ExternalLink } from 'lucide-react';
import type { MerchantReportCard } from '../src/types';

type AnalysisStatus = 'idle' | 'analyzing' | 'complete' | 'error';

function App() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<MerchantReportCard | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [error, setError] = useState<string>('');

  const handleAnalyze = async () => {
    if (!url.trim()) return;

    setStatus('analyzing');
    setResult(null);
    setError('');

    try {
      const response = await fetch(`/api/analyze?url=${encodeURIComponent(url)}`);

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json();

      if (data.success && data.reportCard) {
        setResult(data.reportCard);
        setStatus('complete');
      } else {
        throw new Error(data.error || 'Analysis failed');
      }
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    }
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setStatus('idle');
    setError('');
  };

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-400';
      case 'B': return 'text-blue-400';
      case 'C': return 'text-yellow-400';
      case 'D': return 'text-orange-400';
      case 'F': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getGradeBg = (grade: string) => {
    switch (grade) {
      case 'A': return 'bg-green-500/10 border-green-500/30';
      case 'B': return 'bg-blue-500/10 border-blue-500/30';
      case 'C': return 'bg-yellow-500/10 border-yellow-500/30';
      case 'D': return 'bg-orange-500/10 border-orange-500/30';
      case 'F': return 'bg-red-500/10 border-red-500/30';
      default: return 'bg-slate-500/10 border-slate-500/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Merchant Experience Lens</h1>
                <p className="text-sm text-purple-300">Analyze store performance & conversion blockers</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-purple-300">Powered by Lighthouse</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Search className="w-5 h-5 text-purple-400" />
                Store URL
              </h2>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
                placeholder="https://yourstore.myshopify.com"
                className="w-full bg-slate-900 text-white p-4 rounded-lg border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 text-sm"
                disabled={status === 'analyzing'}
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={!url.trim() || status === 'analyzing'}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  {status === 'analyzing' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Analyze Store
                    </>
                  )}
                </button>
                {result && (
                  <button
                    onClick={handleReset}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Example URLs */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h3 className="text-sm font-semibold text-purple-300 mb-3">Try an example:</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setUrl('https://www.shopify.com')}
                  className="w-full text-left text-sm bg-slate-900/50 hover:bg-slate-900 text-purple-300 py-2 px-3 rounded border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                >
                  Shopify Homepage
                </button>
                <button
                  onClick={() => setUrl('https://www.allbirds.com')}
                  className="w-full text-left text-sm bg-slate-900/50 hover:bg-slate-900 text-purple-300 py-2 px-3 rounded border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                >
                  Allbirds (High-performing store)
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {status === 'idle' && (
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-12 text-center">
                <Eye className="w-16 h-16 text-purple-400 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium text-white mb-2">Ready to Analyze</h3>
                <p className="text-purple-300 text-sm">
                  Enter a store URL and click "Analyze Store" to get started.
                </p>
              </div>
            )}

            {status === 'error' && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-300 mb-1">Analysis Failed</h3>
                    <p className="text-sm text-slate-300">{error || 'Please try again'}</p>
                  </div>
                </div>
              </div>
            )}

            {result && status === 'complete' && (
              <>
                {/* Overall Grade */}
                <div className={`rounded-lg p-6 border ${getGradeBg(result.overallGrade)}`}>
                  <div className="text-center">
                    <h3 className="text-sm font-semibold text-slate-300 mb-2">Overall Grade</h3>
                    <div className={`text-6xl font-bold ${getGradeColor(result.overallGrade)}`}>
                      {result.overallGrade}
                    </div>
                    <div className="text-2xl text-slate-400 mt-2">
                      {result.overallScore}/100
                    </div>
                    <a
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-400 hover:text-purple-300 mt-2 inline-flex items-center gap-1"
                    >
                      {result.url}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Score Card */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Score Card</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300">Performance</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${getGradeColor(result.performance.grade)}`}>
                          {result.performance.grade}
                        </span>
                        <span className="text-slate-500 text-sm">
                          ({result.performance.score}/100)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300">Accessibility</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${getGradeColor(result.accessibility.grade)}`}>
                          {result.accessibility.grade}
                        </span>
                        <span className="text-slate-500 text-sm">
                          ({result.accessibility.score}/100)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Search className="w-4 h-4 text-purple-400" />
                        <span className="text-slate-300">SEO</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${getGradeColor(result.seo.grade)}`}>
                          {result.seo.grade}
                        </span>
                        <span className="text-slate-500 text-sm">
                          ({result.seo.score}/100)
                        </span>
                      </div>
                    </div>
                  </div>

                  {result.shopifySpecific.isShopify && (
                    <div className="mt-4 pt-4 border-t border-purple-500/20">
                      <div className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-slate-300">Shopify Store Detected</span>
                        {result.shopifySpecific.apps && (
                          <span className="text-slate-500">
                            ({result.shopifySpecific.apps} apps)
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Key Findings */}
                {result.keyFindings.length > 0 && (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Key Findings</h3>
                    <ul className="space-y-2">
                      {result.keyFindings.map((finding, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-slate-300">
                          <span className="text-purple-400 mt-0.5">•</span>
                          <span>{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Conversion Blockers */}
                {result.conversionBlockers.length > 0 && (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
                    <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-orange-400" />
                      Conversion Blockers
                    </h3>
                    <div className="space-y-3">
                      {result.conversionBlockers.slice(0, 5).map((blocker, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border ${
                            blocker.severity === 'high'
                              ? 'bg-red-500/10 border-red-500/30'
                              : blocker.severity === 'medium'
                              ? 'bg-yellow-500/10 border-yellow-500/30'
                              : 'bg-blue-500/10 border-blue-500/30'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${
                              blocker.severity === 'high'
                                ? 'bg-red-500 text-white'
                                : blocker.severity === 'medium'
                                ? 'bg-yellow-500 text-slate-900'
                                : 'bg-blue-500 text-white'
                            }`}>
                              {blocker.severity.toUpperCase()}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-white">{blocker.description}</p>
                              <p className="text-xs text-slate-400 mt-1">{blocker.impact}</p>
                              <p className="text-xs text-purple-300 mt-2">
                                → {blocker.recommendation}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                {result.recommendations.length > 0 && (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Top Recommendations</h3>
                    <ol className="space-y-2">
                      {result.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-3 text-sm text-slate-300">
                          <span className="font-bold text-purple-400">{index + 1}.</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-purple-300/70">
            Built with Siena intelligence for merchant success.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
