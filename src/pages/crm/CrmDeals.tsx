import React from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';

export default function CrmDeals() {
  const stages = [
    { id: 'prospecting', name: 'Prospecting', value: '$45,000' },
    { id: 'qualification', name: 'Qualification', value: '$120,000' },
    { id: 'proposal', name: 'Proposal', value: '$85,000' },
    { id: 'negotiation', name: 'Negotiation', value: '$250,000' },
    { id: 'closed_won', name: 'Closed Won', value: '$450,000' }
  ];

  const deals = [
    { id: 1, name: 'Cloud Migration Project', company: 'Wayne Enterprises', amount: '$45,000', stage: 'prospecting', prob: 20 },
    { id: 2, name: 'Security Audit Q3', company: 'Stark Industries', amount: '$120,000', stage: 'qualification', prob: 40 },
    { id: 3, name: 'Enterprise License Renewal', company: 'Acme Corp', amount: '$85,000', stage: 'proposal', prob: 60 },
    { id: 4, name: 'Data Center Upgrade', company: 'Global Logistics', amount: '$250,000', stage: 'negotiation', prob: 80 },
  ];

  return (
    <div className="h-full flex flex-col">
      <div className="sm:flex sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales Pipeline</h1>
          <p className="mt-1 text-sm text-gray-500">Track and manage active opportunities.</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            New Deal
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max h-full">
          {stages.map(stage => (
            <div key={stage.id} className="w-80 flex flex-col bg-gray-50 rounded-lg border border-gray-200">
              <div className="p-3 border-b border-gray-200 flex items-center justify-between bg-white rounded-t-lg">
                <h3 className="font-medium text-gray-900 text-sm">{stage.name}</h3>
                <span className="text-sm font-semibold text-gray-500">{stage.value}</span>
              </div>
              <div className="p-3 flex-1 space-y-3 overflow-y-auto">
                {deals.filter(d => d.stage === stage.id).map(deal => (
                  <div key={deal.id} className="bg-white p-4 rounded border border-gray-200 shadow-sm cursor-pointer hover:border-blue-400 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-sm font-bold text-gray-900 leading-tight">{deal.name}</h4>
                      <button className="text-gray-400 hover:text-gray-700">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">{deal.company}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-semibold text-gray-900">{deal.amount}</span>
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700">
                        {deal.prob}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
