import { useState } from 'react';
import { AlertCircle, CheckCircle, Code, Code2, Copy, Sparkles, User } from 'lucide-react';
import { analyzeShopifyScript } from './services/debugger';
import { DebugResult, AnalysisStatus } from './types';

type ExplanationTab = 'technical' | 'merchant';

function App() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<DebugResult | null>(null);
  const [status, setStatus] = useState<AnalysisStatus>('idle');
  const [activeTab, setActiveTab] = useState<ExplanationTab>('technical');
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) return;

    setStatus('analyzing');
    setResult(null);

    try {
      const analysisResult = await analyzeShopifyScript(code);
      setResult(analysisResult);
      setStatus('complete');
    } catch (error) {
      setStatus('error');
      console.error('Analysis failed:', error);
    }
  };

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode('');
    setResult(null);
    setStatus('idle');
    setActiveTab('technical');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <Code className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">Script Debugger</h1>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-purple-300">Empathy + Technical Reasoning</span>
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
                <Code className="w-5 h-5 text-purple-400" />
                Paste Your Code
              </h2>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Paste your script or Liquid code here...&#10;&#10;Example:&#10;Input.cart.line_items.each do |line_item|&#10;  if line_item.variant.product.title == 'Special Product'&#10;    line_item.change_line_price(line_item.line_price * 0.9, message: '10% off!')&#10;  end"
                className="w-full h-96 bg-slate-900 text-white p-4 rounded-lg border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 font-mono text-sm resize-none"
                disabled={status === 'analyzing'}
              />
              <div className="flex gap-3 mt-4">
                <button
                  onClick={handleAnalyze}
                  disabled={!code.trim() || status === 'analyzing'}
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
                      Debug Code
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

            {/* Example Scripts */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h3 className="text-sm font-semibold text-purple-300 mb-3">Try an example:</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setCode(`Input.cart.line_items.each do |line_item|
  if line_item.variant.product.title == "Special Product"
    line_item.change_line_price(line_item.line_price * 0.9, message: "10% off!")
  # Missing 'end' statement here

Output.cart = Input.cart`)}
                  className="w-full text-left text-sm bg-slate-900/50 hover:bg-slate-900 text-purple-300 py-2 px-3 rounded border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                >
                  Missing 'end' statement
                </button>
                <button
                  onClick={() => setCode(`{% for product in collection.products %}
  <div class="product">
    <h3>{{ product.title }}</h3>
    <p>{{ product.price | money }}
  </div>
<!-- Missing closing tag -->`)}
                  className="w-full text-left text-sm bg-slate-900/50 hover:bg-slate-900 text-purple-300 py-2 px-3 rounded border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                >
                  Unclosed Liquid tag
                </button>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-4">
            {status === 'idle' && (
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-12 text-center">
                <Code className="w-16 h-16 text-purple-400 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-medium text-white mb-2">Ready to Debug</h3>
                <p className="text-purple-300 text-sm">
                  Paste your script or Liquid code and click "Debug Code" to get started.
                </p>
              </div>
            )}

            {result && status === 'complete' && (
              <>
                {/* Status Banner */}
                <div className={`rounded-lg p-4 flex items-start gap-3 ${
                  result.hasIssues
                    ? 'bg-orange-500/10 border border-orange-500/30'
                    : 'bg-green-500/10 border border-green-500/30'
                }`}>
                  {result.hasIssues ? (
                    <AlertCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <h3 className={`font-semibold mb-1 ${
                      result.hasIssues ? 'text-orange-300' : 'text-green-300'
                    }`}>
                      {result.hasIssues ? 'Issues Found' : 'All Clear!'}
                    </h3>
                    <p className="text-sm text-slate-300">
                      {result.hasIssues
                        ? `Found ${result.issues.length} issue${result.issues.length > 1 ? 's' : ''} in your code.`
                        : 'Your code looks great! No issues detected.'}
                    </p>
                  </div>
                </div>

                {/* Issues List */}
                {result.issues.length > 0 && (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Issues Detected</h3>
                    <div className="space-y-3">
                      {result.issues.map((issue, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg border ${
                            issue.severity === 'error'
                              ? 'bg-red-500/10 border-red-500/30'
                              : issue.severity === 'warning'
                              ? 'bg-yellow-500/10 border-yellow-500/30'
                              : 'bg-blue-500/10 border-blue-500/30'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${
                              issue.severity === 'error'
                                ? 'bg-red-500 text-white'
                                : issue.severity === 'warning'
                                ? 'bg-yellow-500 text-slate-900'
                                : 'bg-blue-500 text-white'
                            }`}>
                              {issue.severity.toUpperCase()}
                            </span>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-white">{issue.category}</p>
                              <p className="text-sm text-slate-300 mt-1">{issue.message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Explanation Tabs */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 overflow-hidden">
                  {/* Tab Headers */}
                  <div className="flex border-b border-purple-500/20">
                    <button
                      onClick={() => setActiveTab('technical')}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all duration-200 ${
                        activeTab === 'technical'
                          ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                          : 'bg-slate-800/30 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <Code2 className="w-4 h-4" />
                      Technical View
                    </button>
                    <button
                      onClick={() => setActiveTab('merchant')}
                      className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 font-medium transition-all duration-200 ${
                        activeTab === 'merchant'
                          ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                          : 'bg-slate-800/30 text-slate-400 hover:text-slate-300 hover:bg-slate-800/50'
                      }`}
                    >
                      <User className="w-4 h-4" />
                      Merchant View
                    </button>
                  </div>

                  {/* Tab Content */}
                  <div className="p-6">
                    <div className="prose prose-invert prose-sm max-w-none">
                      <div className="text-slate-300 whitespace-pre-line">
                        {activeTab === 'merchant' ? result.merchantExplanation : result.technicalExplanation}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Corrected Code */}
                {result.hasIssues && (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">Corrected Code</h3>
                      <button
                        onClick={() => handleCopy(result.correctedCode)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-purple-300 rounded-lg transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                        {copied ? 'Copied!' : 'Copy'}
                      </button>
                    </div>
                    <pre className="bg-slate-900 text-green-300 p-4 rounded-lg border border-purple-500/30 overflow-x-auto text-sm font-mono">
                      <code>{result.correctedCode}</code>
                    </pre>
                  </div>
                )}
              </>
            )}

            {status === 'error' && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-300 mb-1">Analysis Failed</h3>
                    <p className="text-sm text-slate-300">
                      We encountered an error while analyzing your code. Please try again.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 text-center">
          <p className="text-sm text-purple-300/70">
            Built with empathy + technical reasoning. Perfect for supporting merchants and developers.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
