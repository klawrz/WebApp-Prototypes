import { useState, useEffect, useRef } from 'react';
import { Package, Send, Sparkles, RotateCcw, CheckCircle, AlertCircle, Truck } from 'lucide-react';
import { ConversationAgent } from './services/conversationAgent';
import { shopifyMockAPI } from './services/shopifyMock';
import { Message, ReturnDecisionResult } from './types';

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [agent] = useState(() => new ConversationAgent());
  const [returnResult, setReturnResult] = useState<ReturnDecisionResult | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Send initial greeting
    handleInitialGreeting();
  }, []);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleInitialGreeting = async () => {
    const response = await agent.processMessage('');
    addMessage('assistant', response.message);
  };

  const addMessage = (role: 'user' | 'assistant', content: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}-${Math.random()}`,
      role,
      content,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isProcessing) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    addMessage('user', userMessage);
    setIsProcessing(true);

    try {
      const response = await agent.processMessage(userMessage);
      addMessage('assistant', response.message);

      // If we reached the processing step, make the return decision
      if (response.nextStep === 'processing') {
        await processReturn();
      }
    } catch (error) {
      addMessage('assistant', "I'm sorry, something went wrong. Could you try that again?");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleQuickReply = async (value: string) => {
    if (isProcessing) return;

    addMessage('user', value);
    setIsProcessing(true);

    try {
      const response = await agent.processMessage(value);
      addMessage('assistant', response.message);

      if (response.nextStep === 'processing') {
        await processReturn();
      }
    } catch (error) {
      addMessage('assistant', "I'm sorry, something went wrong. Could you try that again?");
    } finally {
      setIsProcessing(false);
    }
  };

  const processReturn = async () => {
    const state = agent.getState();

    if (!state.orderId || !state.selectedItems || !state.reason) {
      addMessage('assistant', "I'm missing some information. Let me start over.");
      handleReset();
      return;
    }

    try {
      // Show processing message
      await new Promise(resolve => setTimeout(resolve, 1000));

      const result = await shopifyMockAPI.processReturn({
        orderId: state.orderId,
        itemIds: state.selectedItems,
        reason: state.reason,
        description: state.description || '',
        preferExchange: state.preferExchange || false
      });

      setReturnResult(result);

      // Generate appropriate response based on decision
      let finalMessage = result.empathyMessage + '\n\n';

      switch (result.decision) {
        case 'approved':
          if (result.label) {
            finalMessage += `Great news! Your return has been approved. I've generated a prepaid return label for you.\n\n`;
            finalMessage += `📦 Tracking Number: ${result.label.trackingNumber}\n`;
            finalMessage += `🚚 Carrier: ${result.label.carrier}\n`;
            finalMessage += `💰 Estimated Refund: $${result.label.estimatedRefund.toFixed(2)}\n`;
            finalMessage += `💳 Refund Method: ${result.label.refundMethod}\n\n`;
            finalMessage += `You can print your label below. Just pack up the item(s) and drop them off at any ${result.label.carrier} location. You'll receive your refund within 5-7 business days after we receive the return.`;

            if (result.alternatives && result.alternatives.length > 0) {
              finalMessage += '\n\nAlso, ' + result.alternatives.join(' ');
            }
          }
          break;

        case 'exchange-offered':
          finalMessage += `I've approved your return, and I'd love to help you find the perfect replacement!\n\n`;
          if (result.label) {
            finalMessage += `I've generated a return label for you. `;
          }
          if (result.alternatives) {
            finalMessage += result.alternatives.join(' ');
          }
          break;

        case 'needs-review':
          finalMessage += `I want to make sure we handle this perfectly, so I'm going to have our team review your request personally. We'll reach out within 24 hours with a solution.\n\n`;
          if (result.alternatives) {
            finalMessage += 'In the meantime: ' + result.alternatives.join(' ');
          }
          break;

        case 'rejected':
          finalMessage += result.reasoning;
          break;
      }

      addMessage('assistant', finalMessage);
    } catch (error) {
      addMessage('assistant', "I'm having trouble processing your return right now. Please try again in a moment.");
    }
  };

  const handleReset = () => {
    setMessages([]);
    setReturnResult(null);
    agent.reset();
    handleInitialGreeting();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Get the last assistant message to check for quick reply options
  const lastAssistantMessage = messages.filter(m => m.role === 'assistant').pop();
  const showQuickReplies = !isProcessing && !returnResult &&
    (agent.getCurrentStep() === 'reason-selection' ||
     agent.getCurrentStep() === 'exchange-preference');

  const quickReplyOptions = agent.getCurrentStep() === 'reason-selection' ? [
    { label: 'Wrong size or fit', value: 'wrong-size' },
    { label: 'Defective/damaged', value: 'defective' },
    { label: 'Wrong item', value: 'wrong-item' },
    { label: 'Changed my mind', value: 'changed-mind' },
  ] : agent.getCurrentStep() === 'exchange-preference' ? [
    { label: 'Exchange please', value: 'exchange' },
    { label: 'Refund please', value: 'refund' },
  ] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-600 rounded-lg">
                <Package className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Return Assistant</h1>
                <p className="text-sm text-purple-300">Powered by Siena</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-purple-300 hidden sm:inline">Empathy + Intelligence</span>
              </div>
              <button
                onClick={handleReset}
                className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                title="Start over"
              >
                <RotateCcw className="w-5 h-5 text-purple-300" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Chat Container */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 overflow-hidden">
          {/* Messages Area */}
          <div className="h-[600px] overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-700 text-slate-100'
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <span className="text-xs opacity-70 mt-2 block">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-slate-700 rounded-lg p-4">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Return Label Display */}
            {returnResult?.label && (
              <div className="flex justify-center">
                <div className="w-full max-w-md bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg p-6 border-2 border-purple-400 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <Truck className="w-8 h-8 text-white" />
                    <div>
                      <h3 className="text-white font-bold text-lg">Return Label Generated</h3>
                      <p className="text-purple-200 text-sm">Ready to print</p>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded p-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-purple-200">Tracking:</span>
                      <span className="text-white font-mono">{returnResult.label.trackingNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">Carrier:</span>
                      <span className="text-white">{returnResult.label.carrier}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-purple-200">Refund:</span>
                      <span className="text-white font-semibold">${returnResult.label.estimatedRefund.toFixed(2)}</span>
                    </div>
                  </div>
                  <button className="w-full mt-4 bg-white hover:bg-purple-50 text-purple-900 font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Package className="w-5 h-5" />
                    Download Label (PDF)
                  </button>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Buttons */}
          {showQuickReplies && quickReplyOptions.length > 0 && (
            <div className="px-6 pb-4">
              <div className="flex flex-wrap gap-2">
                {quickReplyOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleQuickReply(option.value)}
                    className="bg-slate-700 hover:bg-purple-600 text-purple-300 hover:text-white px-4 py-2 rounded-lg text-sm transition-all duration-200 border border-purple-500/30 hover:border-purple-500"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-purple-500/20 p-4">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={returnResult ? "Conversation complete. Click reset to start a new return." : "Type your message..."}
                disabled={isProcessing || !!returnResult}
                className="flex-1 bg-slate-900 text-white px-4 py-3 rounded-lg border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim() || isProcessing || !!returnResult}
                className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-colors duration-200 flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Intent Recognition</h3>
                <p className="text-slate-400 text-xs">Understands return reasons and customer needs</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Decision Logic</h3>
                <p className="text-slate-400 text-xs">Smart routing based on return policies</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-4">
            <div className="flex items-start gap-3">
              <Package className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-white font-semibold text-sm mb-1">Empathy First</h3>
                <p className="text-slate-400 text-xs">Conversational and supportive responses</p>
              </div>
            </div>
          </div>
        </div>

        {/* Example Orders */}
        <div className="mt-6 bg-slate-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 p-4">
          <h3 className="text-sm font-semibold text-purple-300 mb-3">Try these example order numbers:</h3>
          <div className="flex flex-wrap gap-2">
            <code className="bg-slate-900 text-purple-300 px-3 py-1 rounded text-sm">#1234</code>
            <code className="bg-slate-900 text-purple-300 px-3 py-1 rounded text-sm">#1235</code>
            <code className="bg-slate-900 text-purple-300 px-3 py-1 rounded text-sm">ORD-001</code>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 pb-8 text-center">
        <p className="text-sm text-purple-300/70">
          Built with empathy + technical reasoning. Simulating Siena-style return agent.
        </p>
      </footer>
    </div>
  );
}

export default App;
