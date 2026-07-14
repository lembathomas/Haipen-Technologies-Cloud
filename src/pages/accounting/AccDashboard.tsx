import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, BookOpen } from 'lucide-react';

export default function AccDashboard() {
  const stats = [
    { name: 'Total Revenue', stat: '$120,000.00', icon: TrendingUp, change: '+12% this month', changeType: 'increase' },
    { name: 'Total Expenses', stat: '$42,500.00', icon: TrendingDown, change: '-2% this month', changeType: 'increase' },
    { name: 'Net Income', stat: '$77,500.00', icon: DollarSign, change: '+8% this month', changeType: 'increase' },
    { name: 'Pending Journals', stat: '5', icon: BookOpen, change: 'Needs approval', changeType: 'neutral' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Accounting Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Financial overview and general ledger summary.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div key={item.name} className="bg-white overflow-hidden rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <item.icon className="h-6 w-6 text-gray-400" aria-hidden="true" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{item.stat}</div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      item.changeType === 'increase' ? 'text-green-600' : 'text-gray-500'
                    }`}>
                      {item.change}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
