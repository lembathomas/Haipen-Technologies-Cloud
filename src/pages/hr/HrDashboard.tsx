import React from 'react';
import { Users, FileText, Calendar, DollarSign } from 'lucide-react';

export default function HrDashboard() {
  const stats = [
    { name: 'Total Employees', stat: '142', icon: Users, change: '+4 this month', changeType: 'increase' },
    { name: 'Open Positions', stat: '8', icon: FileText, change: '3 new', changeType: 'neutral' },
    { name: 'On Leave Today', stat: '5', icon: Calendar, change: '2 sick, 3 vacation', changeType: 'neutral' },
    { name: 'Payroll Total (Last)', stat: '$425k', icon: DollarSign, change: '+$12k from prev', changeType: 'increase' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">HR & Payroll Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overview of human resources and recent payroll activities.</p>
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
