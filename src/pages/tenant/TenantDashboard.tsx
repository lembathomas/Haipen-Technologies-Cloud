import React from 'react';
import { Users, Building, Activity, CreditCard } from 'lucide-react';

export default function TenantDashboard() {
  const stats = [
    { name: 'Total Members', stat: '24', icon: Users, change: '+12%', changeType: 'increase' },
    { name: 'Active Projects', stat: '12', icon: Building, change: '+2', changeType: 'increase' },
    { name: 'System Status', stat: 'Healthy', icon: Activity, change: '100% Uptime', changeType: 'neutral' },
    { name: 'Current Plan', stat: 'Enterprise', icon: CreditCard, change: 'Renews in 14 days', changeType: 'neutral' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Acme Corp Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overview of your tenant organization metrics and recent activity.</p>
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

      <div className="mt-8 bg-white border border-gray-200 rounded-xl shadow-sm">
        <div className="px-6 py-5 border-b border-gray-200">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Activity</h3>
        </div>
        <div className="p-6 text-center text-gray-500 py-12">
          <Activity className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p>No recent activity to display.</p>
        </div>
      </div>
    </div>
  );
}
