import { useState } from 'react';
import { Heart, Briefcase, Zap, Sparkles, MessageSquare, TrendingUp, User, MessageCircle, UserCircle, ShoppingBag, Megaphone } from 'lucide-react';
import { PersonaSettings, Scenario, AgentRole } from './types';
import { generateReply, calculateCSAT, getConfidenceLevel } from './services/replyGenerator';
import { scenarios } from './data/scenarios';

type EmpathyLevel = 'direct' | 'balanced' | 'warm';
type FormalityLevel = 'casual' | 'professional' | 'formal';
type ConcisenessLevel = 'detailed' | 'moderate' | 'brief';

function App() {
  const [settings, setSettings] = useState<PersonaSettings>({
    empathy: 50,
    formality: 50,
    conciseness: 50,
    includeGreeting: true,
    includeSignoff: true,
    greetingText: "Hello!",
    signoffText: "Best regards,\nSupport Team",
    agentRole: 'support',
    agentName: "Alex",
    includeAIDisclosure: false,
    greetingMode: 'deterministic',
    signoffMode: 'deterministic',
    includeNameInGreeting: false,
  });

  const [selectedScenario, setSelectedScenario] = useState<Scenario>(scenarios[0]);

  const setEmpathy = (level: EmpathyLevel) => {
    const values = { direct: 20, balanced: 50, warm: 80 };
    setSettings({ ...settings, empathy: values[level] });
  };

  const setFormality = (level: FormalityLevel) => {
    const values = { casual: 20, professional: 50, formal: 80 };
    setSettings({ ...settings, formality: values[level] });
  };

  const setConciseness = (level: ConcisenessLevel) => {
    const values = { detailed: 20, moderate: 50, brief: 80 };
    setSettings({ ...settings, conciseness: values[level] });
  };

  const getEmpathyLevel = (): EmpathyLevel => {
    if (settings.empathy < 35) return 'direct';
    if (settings.empathy < 65) return 'balanced';
    return 'warm';
  };

  const getFormalityLevel = (): FormalityLevel => {
    if (settings.formality < 35) return 'casual';
    if (settings.formality < 65) return 'professional';
    return 'formal';
  };

  const getConcisenessLevel = (): ConcisenessLevel => {
    if (settings.conciseness < 35) return 'detailed';
    if (settings.conciseness < 65) return 'moderate';
    return 'brief';
  };

  const reply = generateReply(selectedScenario, settings);
  const csatScore = calculateCSAT(settings, selectedScenario);
  const confidence = getConfidenceLevel(settings);

  const getCSATColor = (score: number) => {
    if (score >= 4.5) return 'text-green-400';
    if (score >= 3.5) return 'text-blue-400';
    if (score >= 2.5) return 'text-yellow-400';
    return 'text-orange-400';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white">AI Persona Configurator</h1>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-sm text-purple-300">Real-time Tone Adjustment</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Left Panel - Controls */}
          <div className="space-y-6 flex flex-col">
            {/* Agent Identity */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-purple-400" />
                Agent Identity
              </h2>

              {/* Agent Name */}
              <div className="mb-4">
                <label className="block text-sm text-slate-300 mb-2 font-medium">Agent Name</label>
                <input
                  type="text"
                  value={settings.agentName}
                  onChange={(e) => setSettings({ ...settings, agentName: e.target.value })}
                  placeholder="Enter agent name..."
                  className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                {settings.agentName && (
                  <label className="flex items-center gap-2 mt-2 px-3 py-2 bg-slate-700/30 rounded-lg cursor-pointer transition-all hover:bg-slate-700/50">
                    <input
                      type="checkbox"
                      checked={settings.includeNameInGreeting}
                      onChange={(e) => setSettings({ ...settings, includeNameInGreeting: e.target.checked })}
                      className="w-4 h-4 rounded border-slate-500 text-purple-600 focus:ring-purple-500 focus:ring-offset-slate-800"
                    />
                    <span className="text-xs text-slate-300">Include name in greeting</span>
                  </label>
                )}
              </div>

              {/* AI Disclosure */}
              <div className="mb-4">
                <label className="flex items-center gap-3 px-4 py-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:bg-slate-700 hover:border-slate-500 cursor-pointer transition-all">
                  <input
                    type="checkbox"
                    checked={settings.includeAIDisclosure}
                    onChange={(e) => setSettings({ ...settings, includeAIDisclosure: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-500 text-purple-600 focus:ring-purple-500 focus:ring-offset-slate-800"
                  />
                  <span className="text-slate-300 font-medium">Include AI Disclosure</span>
                </label>
                {settings.includeAIDisclosure && (
                  <p className="mt-2 text-xs text-slate-400 px-4">
                    A note will be added indicating this is an AI assistant
                  </p>
                )}
              </div>

              {/* Agent Role */}
              <div>
                <label className="block text-sm text-slate-300 mb-2 font-medium">Agent Role</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setSettings({ ...settings, agentRole: 'support' })}
                    className={`px-4 py-4 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                      settings.agentRole === 'support'
                        ? 'bg-indigo-600 text-white border-2 border-indigo-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <UserCircle className="w-6 h-6" />
                    <span>Support</span>
                  </button>
                  <button
                    onClick={() => setSettings({ ...settings, agentRole: 'sales' })}
                    className={`px-4 py-4 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                      settings.agentRole === 'sales'
                        ? 'bg-indigo-600 text-white border-2 border-indigo-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <ShoppingBag className="w-6 h-6" />
                    <span>Sales</span>
                  </button>
                  <button
                    onClick={() => setSettings({ ...settings, agentRole: 'marketing' })}
                    className={`px-4 py-4 rounded-lg font-medium transition-all flex flex-col items-center gap-2 ${
                      settings.agentRole === 'marketing'
                        ? 'bg-indigo-600 text-white border-2 border-indigo-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    <Megaphone className="w-6 h-6" />
                    <span>Marketing</span>
                  </button>
                </div>
                <div className="mt-3 p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                  <p className="text-xs text-slate-400">
                    {settings.agentRole === 'support' && "Focus: Solve customer issues efficiently and empathetically"}
                    {settings.agentRole === 'sales' && "Focus: Identify upsell opportunities and drive conversions"}
                    {settings.agentRole === 'marketing' && "Focus: Promote current campaigns and social media engagement"}
                  </p>
                </div>
              </div>
            </div>

            {/* Persona Controls */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                Persona Settings
              </h2>

              {/* Empathy Control */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-blue-400" />
                  <label className="text-white font-medium">Empathy</label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setEmpathy('direct')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getEmpathyLevel() === 'direct'
                        ? 'bg-blue-600 text-white border-2 border-blue-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Direct
                  </button>
                  <button
                    onClick={() => setEmpathy('balanced')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getEmpathyLevel() === 'balanced'
                        ? 'bg-blue-600 text-white border-2 border-blue-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Balanced
                  </button>
                  <button
                    onClick={() => setEmpathy('warm')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getEmpathyLevel() === 'warm'
                        ? 'bg-blue-600 text-white border-2 border-blue-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Warm
                  </button>
                </div>
              </div>

              {/* Formality Control */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-5 h-5 text-purple-400" />
                  <label className="text-white font-medium">Formality</label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setFormality('casual')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getFormalityLevel() === 'casual'
                        ? 'bg-purple-600 text-white border-2 border-purple-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Casual
                  </button>
                  <button
                    onClick={() => setFormality('professional')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getFormalityLevel() === 'professional'
                        ? 'bg-purple-600 text-white border-2 border-purple-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Professional
                  </button>
                  <button
                    onClick={() => setFormality('formal')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getFormalityLevel() === 'formal'
                        ? 'bg-purple-600 text-white border-2 border-purple-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Formal
                  </button>
                </div>
              </div>

              {/* Conciseness Control */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-orange-400" />
                  <label className="text-white font-medium">Conciseness</label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setConciseness('detailed')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getConcisenessLevel() === 'detailed'
                        ? 'bg-orange-600 text-white border-2 border-orange-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Detailed
                  </button>
                  <button
                    onClick={() => setConciseness('moderate')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getConcisenessLevel() === 'moderate'
                        ? 'bg-orange-600 text-white border-2 border-orange-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Moderate
                  </button>
                  <button
                    onClick={() => setConciseness('brief')}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      getConcisenessLevel() === 'brief'
                        ? 'bg-orange-600 text-white border-2 border-orange-400 shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                  >
                    Brief
                  </button>
                </div>
              </div>

              {/* Greeting & Signoff Control */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MessageCircle className="w-5 h-5 text-green-400" />
                  <label className="text-white font-medium">Response Format</label>
                </div>
                <div className="space-y-4">
                  {/* Greeting Section */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 px-4 py-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:bg-slate-700 hover:border-slate-500 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={settings.includeGreeting}
                        onChange={(e) => setSettings({ ...settings, includeGreeting: e.target.checked })}
                        className="w-4 h-4 rounded border-slate-500 text-green-600 focus:ring-green-500 focus:ring-offset-slate-800"
                      />
                      <span className="text-slate-300 font-medium">Include Greeting</span>
                    </label>
                    {settings.includeGreeting && (
                      <div className="pl-2 space-y-2">
                        {/* Greeting Mode Toggle */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setSettings({ ...settings, greetingMode: 'deterministic' })}
                            className={`px-3 py-2 text-xs rounded-lg font-medium transition-all ${
                              settings.greetingMode === 'deterministic'
                                ? 'bg-green-600 text-white border border-green-400'
                                : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700'
                            }`}
                          >
                            Fixed
                          </button>
                          <button
                            onClick={() => setSettings({ ...settings, greetingMode: 'dynamic' })}
                            className={`px-3 py-2 text-xs rounded-lg font-medium transition-all ${
                              settings.greetingMode === 'dynamic'
                                ? 'bg-green-600 text-white border border-green-400'
                                : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700'
                            }`}
                          >
                            Dynamic
                          </button>
                        </div>

                        {settings.greetingMode === 'deterministic' ? (
                          <>
                            <input
                              type="text"
                              value={settings.greetingText}
                              onChange={(e) => setSettings({ ...settings, greetingText: e.target.value })}
                              placeholder="Enter custom greeting..."
                              className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => setSettings({ ...settings, greetingText: "Hey there!" })}
                                className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded border border-slate-600 hover:bg-slate-700 hover:border-green-500/50 transition-all"
                              >
                                Casual
                              </button>
                              <button
                                onClick={() => setSettings({ ...settings, greetingText: "Hello!" })}
                                className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded border border-slate-600 hover:bg-slate-700 hover:border-green-500/50 transition-all"
                              >
                                Professional
                              </button>
                              <button
                                onClick={() => setSettings({ ...settings, greetingText: "Dear valued customer," })}
                                className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded border border-slate-600 hover:bg-slate-700 hover:border-green-500/50 transition-all"
                              >
                                Formal
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                            <p className="text-xs text-slate-400">
                              Greeting will adapt based on role and formality settings
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Signoff Section */}
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 px-4 py-3 bg-slate-700/50 rounded-lg border border-slate-600 hover:bg-slate-700 hover:border-slate-500 cursor-pointer transition-all">
                      <input
                        type="checkbox"
                        checked={settings.includeSignoff}
                        onChange={(e) => setSettings({ ...settings, includeSignoff: e.target.checked })}
                        className="w-4 h-4 rounded border-slate-500 text-green-600 focus:ring-green-500 focus:ring-offset-slate-800"
                      />
                      <span className="text-slate-300 font-medium">Include Signoff</span>
                    </label>
                    {settings.includeSignoff && (
                      <div className="pl-2 space-y-2">
                        {/* Signoff Mode Toggle */}
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setSettings({ ...settings, signoffMode: 'deterministic' })}
                            className={`px-3 py-2 text-xs rounded-lg font-medium transition-all ${
                              settings.signoffMode === 'deterministic'
                                ? 'bg-green-600 text-white border border-green-400'
                                : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700'
                            }`}
                          >
                            Fixed
                          </button>
                          <button
                            onClick={() => setSettings({ ...settings, signoffMode: 'dynamic' })}
                            className={`px-3 py-2 text-xs rounded-lg font-medium transition-all ${
                              settings.signoffMode === 'dynamic'
                                ? 'bg-green-600 text-white border border-green-400'
                                : 'bg-slate-700/50 text-slate-300 border border-slate-600 hover:bg-slate-700'
                            }`}
                          >
                            Dynamic
                          </button>
                        </div>

                        {settings.signoffMode === 'deterministic' ? (
                          <>
                            <textarea
                              value={settings.signoffText}
                              onChange={(e) => setSettings({ ...settings, signoffText: e.target.value })}
                              placeholder="Enter custom signoff..."
                              rows={2}
                              className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                            />
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => setSettings({ ...settings, signoffText: "Cheers,\nThe Team" })}
                                className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded border border-slate-600 hover:bg-slate-700 hover:border-green-500/50 transition-all"
                              >
                                Casual
                              </button>
                              <button
                                onClick={() => setSettings({ ...settings, signoffText: "Best regards,\nSupport Team" })}
                                className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded border border-slate-600 hover:bg-slate-700 hover:border-green-500/50 transition-all"
                              >
                                Professional
                              </button>
                              <button
                                onClick={() => setSettings({ ...settings, signoffText: "Sincerely,\nCustomer Support Team" })}
                                className="px-3 py-1 text-xs bg-slate-700/50 text-slate-300 rounded border border-slate-600 hover:bg-slate-700 hover:border-green-500/50 transition-all"
                              >
                                Formal
                              </button>
                            </div>
                          </>
                        ) : (
                          <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                            <p className="text-xs text-slate-400">
                              Signoff will adapt based on role and formality settings
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Scenario Selection */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
                Select Scenario
              </h3>
              <div className="space-y-2">
                {scenarios.map((scenario) => (
                  <button
                    key={scenario.id}
                    onClick={() => setSelectedScenario(scenario)}
                    className={`w-full text-left p-4 rounded-lg border transition-all ${
                      selectedScenario.id === scenario.id
                        ? 'bg-purple-600 border-purple-400 text-white'
                        : 'bg-slate-900/50 border-purple-500/20 text-slate-300 hover:border-purple-500/40 hover:bg-slate-900'
                    }`}
                  >
                    <div className="font-medium mb-1">{scenario.title}</div>
                    <div className="text-sm opacity-80">{scenario.customerMessage}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="space-y-6 flex flex-col">
            {/* Customer Message */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h3 className="text-sm font-semibold text-purple-300 mb-3">Customer Message</h3>
              <div className="bg-slate-900/50 rounded-lg p-4 border-l-4 border-blue-500">
                <p className="text-white mb-2">{selectedScenario.customerMessage}</p>
                <p className="text-xs text-slate-400 mt-3 pt-3 border-t border-slate-700">
                  <span className="font-medium">Context:</span> {selectedScenario.context}
                </p>
              </div>
            </div>

            {/* AI Response Preview */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-400" />
                  AI Response Preview
                </h3>
                <div className="flex items-center gap-2 px-3 py-1 bg-purple-600/20 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-purple-300">Live</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-900/30 to-slate-900/30 rounded-lg p-6 border border-purple-500/30">
                <p className="text-white text-lg leading-relaxed">{reply}</p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <span>Character count: {reply.length}</span>
                <span>•</span>
                <span>Word count: {reply.split(' ').length}</span>
              </div>
            </div>

            {/* CX Metric Predictor */}
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-purple-400" />
                CX Metric Predictor
              </h3>
              <div className="space-y-4">
                {/* Predicted CSAT */}
                <div className="bg-slate-900/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-400">Predicted CSAT</span>
                    <span className={`text-2xl font-bold ${getCSATColor(csatScore)}`}>
                      {csatScore.toFixed(2)} / 5.0
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${
                        csatScore >= 4.5 ? 'bg-green-400' :
                        csatScore >= 3.5 ? 'bg-blue-400' :
                        csatScore >= 2.5 ? 'bg-yellow-400' :
                        'bg-orange-400'
                      }`}
                      style={{ width: `${(csatScore / 5) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Confidence Level */}
                <div className="bg-slate-900/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-400">Confidence Level</span>
                    <span className="text-lg font-semibold text-purple-300">
                      {confidence.toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-purple-500 transition-all duration-300"
                      style={{ width: `${confidence}%` }}
                    />
                  </div>
                </div>

                {/* Current Settings */}
                <div className="space-y-2">
                  <div className="text-xs text-slate-400 font-medium mb-2">Current Settings:</div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2">
                      <Heart className="w-3 h-3 text-blue-400" />
                      Empathy
                    </span>
                    <span className="text-blue-300 font-medium capitalize">{getEmpathyLevel()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2">
                      <Briefcase className="w-3 h-3 text-purple-400" />
                      Formality
                    </span>
                    <span className="text-purple-300 font-medium capitalize">{getFormalityLevel()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400 flex items-center gap-2">
                      <Zap className="w-3 h-3 text-orange-400" />
                      Conciseness
                    </span>
                    <span className="text-orange-300 font-medium capitalize">{getConcisenessLevel()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-sm text-purple-300/70">
            Adjust persona settings to see how AI responses adapt in real-time
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
