'use client';

import { useState } from 'react';
import { TicketInput } from '@/types';

interface TicketFormProps {
  onSubmit: (ticket: TicketInput) => void;
  isLoading: boolean;
}

export default function TicketForm({ onSubmit, isLoading }: TicketFormProps) {
  const [description, setDescription] = useState('');
  const [customerContext, setCustomerContext] = useState('');
  const [previousAttempts, setPreviousAttempts] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      description,
      customerContext: customerContext || undefined,
      previousAttempts: previousAttempts || undefined,
    });
  };

  const loadExample = () => {
    setDescription('Chat widget not showing up on headless theme');
    setCustomerContext('Customer is using Shopify with a custom headless theme built with Next.js');
    setPreviousAttempts('Customer tried clearing cache and reinstalling the app');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <div className="flex justify-between items-center mb-2">
          <label htmlFor="description" className="block text-sm font-medium text-white">
            Support Ticket Description *
          </label>
          <button
            type="button"
            onClick={loadExample}
            className="px-3 py-1.5 text-xs font-medium bg-slate-700 hover:bg-slate-600 text-purple-300 rounded-lg transition-colors border border-purple-500/30 cursor-pointer"
          >
            Load Example
          </button>
        </div>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={4}
          className="w-full px-3 py-2 bg-slate-900 text-white border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500"
          placeholder="e.g., Chat widget not showing up on headless theme"
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="customerContext" className="block text-sm font-medium text-white mb-2">
          Customer Context (optional)
        </label>
        <textarea
          id="customerContext"
          value={customerContext}
          onChange={(e) => setCustomerContext(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 bg-slate-900 text-white border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500"
          placeholder="e.g., Platform, environment, tech stack, etc."
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="previousAttempts" className="block text-sm font-medium text-white mb-2">
          Previous Troubleshooting Attempts (optional)
        </label>
        <textarea
          id="previousAttempts"
          value={previousAttempts}
          onChange={(e) => setPreviousAttempts(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 bg-slate-900 text-white border border-purple-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500"
          placeholder="e.g., Steps already tried by customer or support agent"
          disabled={isLoading}
        />
      </div>

      <button
        type="submit"
        disabled={isLoading || !description}
        className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 cursor-pointer"
      >
        {isLoading ? 'Generating Flow...' : 'Generate Troubleshooting Flow'}
      </button>
    </form>
  );
}
