import React from 'react';
import { Building2, CreditCard, Users, ShieldAlert, Settings, Activity, Server, Zap } from 'lucide-react';

export default function SuperAdminDashboard() {
  const stats = [
    { name: 'Total Tenants', stat: '1,245', icon: Building2, change: '+124 this month' },
    { name: 'MRR', stat: '$345.2K', icon: CreditCard, change: '+$24K this month' },
    { name: 'Total Users', stat: '45,231', icon: Users, change: '+2,341 this month' },
    { name: 'Active Alerts', stat: '3', icon: ShieldAlert, change: 'Requires attention' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Super Admin Portal</h1>
          <p className="mt-1 text-sm text-gray-500">Global platform monitoring, tenant management, and revenue analytics.</p>
        </div>
        <div className="flex gap-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <Server className="h-4 w-4 mr-2" />
            System Health
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            <Settings className="h-4 w-4 mr-2" />
            Global Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((item) => (
          <div key={item.name} className="bg-white overflow-hidden rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center">
              <div className="flex-shrink-0 p-3 bg-gray-50 rounded-lg">
                <item.icon className="h-6 w-6 text-gray-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{item.stat}</div>
                  </dd>
                  <dd className="text-xs text-gray-500 mt-1">{item.change}</dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Tenants</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                    T{i}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">Tenant Enterprise {i}</p>
                    <p className="text-xs text-gray-500">Plan: Enterprise • Region: US-East</p>
                  </div>
                </div>
                <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">Manage</button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Feature Flags</h3>
            <Zap className="h-5 w-5 text-yellow-500" />
          </div>
          <div className="divide-y divide-gray-200">
            {['New AI Assistant', 'Advanced Reporting', 'Beta Marketplace', 'Redesigned Checkout'].map((feature, idx) => (
              <div key={feature} className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{feature}</p>
                  <p className="text-xs text-gray-500">Global rollout status</p>
                </div>
                <div className="flex items-center">
                  <div className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${idx < 2 ? 'bg-blue-600' : 'bg-gray-200'}`}>
                    <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${idx < 2 ? 'translate-x-5' : 'translate-x-0'}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
