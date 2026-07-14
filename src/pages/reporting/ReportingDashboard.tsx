import React from 'react';
import { BarChart3, PieChart, Download, FileText, Calendar, Filter, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

export default function ReportingDashboard() {
  const kpis = [
    { name: 'Total Revenue', value: '$124,500', trend: '+14%', icon: DollarSign, color: 'text-green-600' },
    { name: 'Active Users', value: '8,234', trend: '+5%', icon: Users, color: 'text-blue-600' },
    { name: 'Conversion Rate', value: '3.4%', trend: '-1.2%', icon: Activity, color: 'text-red-600' },
    { name: 'Growth', value: '24%', trend: '+8%', icon: TrendingUp, color: 'text-indigo-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reporting & Analytics</h1>
          <p className="mt-1 text-sm text-gray-500">Interactive dashboards, KPIs, and business intelligence insights.</p>
        </div>
        <div className="flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <Download className="h-4 w-4 mr-2 text-gray-400" />
            Export CSV
          </button>
          <button className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-8 flex gap-4">
        <div className="relative flex-1">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <select className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>Year to Date</option>
          </select>
        </div>
        <div className="relative flex-1">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <select className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500">
            <option>All Departments</option>
            <option>Sales</option>
            <option>Marketing</option>
            <option>Finance</option>
          </select>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {kpis.map((kpi) => (
          <div key={kpi.name} className="bg-white overflow-hidden rounded-xl border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center">
              <div className={`flex-shrink-0 p-3 rounded-lg bg-gray-50 ${kpi.color}`}>
                <kpi.icon className="h-6 w-6" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">{kpi.name}</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{kpi.value}</div>
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                      kpi.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.trend}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm min-h-[300px] flex flex-col">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <BarChart3 className="h-5 w-5 mr-2 text-gray-400" />
            Revenue vs Expenses
          </h3>
          <div className="flex-1 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-300">
            <span className="text-gray-400 text-sm">Interactive Chart Component</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm min-h-[300px] flex flex-col">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <PieChart className="h-5 w-5 mr-2 text-gray-400" />
            Market Share Distribution
          </h3>
          <div className="flex-1 bg-gray-50 rounded-lg flex items-center justify-center border border-dashed border-gray-300">
            <span className="text-gray-400 text-sm">Interactive Pie Component</span>
          </div>
        </div>
      </div>
    </div>
  );
}
