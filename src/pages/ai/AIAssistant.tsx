import React, { useState } from 'react';
import { Sparkles, Send, Bot, User, BarChart2, FileText, Briefcase } from 'lucide-react';

export default function AIAssistant() {
  const [query, setQuery] = useState('');
  
  const suggestions = [
    { text: "Summarize Q3 financial reports", icon: FileText },
    { text: "Analyze recent sales trends", icon: BarChart2 },
    { text: "Draft an offer letter for Jane", icon: Briefcase },
  ];

  return (
    <div className="max-w-5xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <Sparkles className="h-6 w-6 text-indigo-500 mr-2" />
          Haipen AI Assistant
        </h1>
        <p className="mt-1 text-sm text-gray-500">Your intelligent partner for data insights, reporting, and automation.</p>
      </div>

      <div className="flex-1 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col overflow-hidden">
        {/* Chat History Area */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col space-y-6">
          <div className="flex items-start max-w-3xl">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <Bot className="h-5 w-5 text-indigo-600" />
            </div>
            <div className="ml-3 bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 text-sm text-gray-800">
              <p>Hello! I'm your Haipen AI Assistant. I can help you analyze data, generate reports, query the CRM, or assist with HR tasks. What would you like to do today?</p>
            </div>
          </div>
          
          <div className="flex items-start max-w-3xl self-end flex-row-reverse">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center ml-3">
              <User className="h-5 w-5 text-blue-600" />
            </div>
            <div className="bg-blue-600 rounded-2xl rounded-tr-none px-4 py-3 text-sm text-white shadow-sm">
              <p>Can you show me the sales forecast for next month?</p>
            </div>
          </div>

          <div className="flex items-start max-w-3xl">
            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <Bot className="h-5 w-5 text-indigo-600" />
            </div>
            <div className="ml-3 bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 text-sm text-gray-800 w-full">
              <p className="mb-3">Based on current pipeline data and historical trends, here is the projected forecast for next month:</p>
              <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-center h-32 mb-2">
                <span className="text-gray-400 flex items-center"><BarChart2 className="mr-2" /> Predictive Analytics Chart Generated</span>
              </div>
              <p className="text-sm font-medium">Expected Revenue: $185,000 (+12% MoM)</p>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="flex space-x-2 mb-3 overflow-x-auto pb-1">
            {suggestions.map((suggestion, idx) => (
              <button key={idx} className="flex-shrink-0 inline-flex items-center px-3 py-1.5 rounded-full border border-gray-200 bg-white text-xs font-medium text-gray-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors">
                <suggestion.icon className="h-3.5 w-3.5 mr-1.5" />
                {suggestion.text}
              </button>
            ))}
          </div>
          
          <div className="relative flex items-end bg-white border border-gray-300 rounded-xl shadow-sm focus-within:ring-1 focus-within:ring-indigo-500 focus-within:border-indigo-500 overflow-hidden">
            <textarea
              rows={1}
              className="block w-full py-3 px-4 resize-none outline-none text-sm placeholder-gray-400 bg-transparent max-h-32"
              placeholder="Ask AI for insights, summaries, or tasks..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ minHeight: '48px' }}
            />
            <div className="pr-2 pb-2 pl-2">
              <button className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
