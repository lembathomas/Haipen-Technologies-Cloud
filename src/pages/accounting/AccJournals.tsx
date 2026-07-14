import React from 'react';
import { Plus, BookOpen, CheckCircle } from 'lucide-react';

export default function AccJournals() {
  const journals = [
    { id: 'JE-001', date: '2026-07-10', reference: 'INV-001', description: 'Record sales invoice', status: 'Posted', total: '$1,500.00' },
    { id: 'JE-002', date: '2026-07-12', reference: 'EXP-042', description: 'Office supplies purchase', status: 'Draft', total: '$120.00' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Journal Entries</h1>
          <p className="mt-1 text-sm text-gray-500">Record and manage manual journal entries.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Journal
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Journals</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {journals.map((journal) => (
            <div key={journal.id} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between hover:bg-gray-50 transition-colors">
              <div className="mb-4 sm:mb-0">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="text-sm font-bold text-gray-900">{journal.id}</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    journal.status === 'Posted' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {journal.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{journal.date} • {journal.reference} • {journal.description}</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Total</p>
                  <p className="text-lg font-bold text-gray-900">{journal.total}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="View Details">
                    <BookOpen className="h-5 w-5" />
                  </button>
                  {journal.status === 'Draft' && (
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Post Journal">
                      <CheckCircle className="h-5 w-5" />
                    </button>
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
