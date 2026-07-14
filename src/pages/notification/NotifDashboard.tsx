import React from 'react';
import { Mail, MessageSquare, Smartphone, Bell, Activity, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function NotifDashboard() {
  const stats = [
    { name: 'Total Sent', stat: '1.2M', icon: Activity, change: '+12% this month', changeType: 'increase' },
    { name: 'Delivery Rate', stat: '98.5%', icon: CheckCircle, change: '+0.5% this month', changeType: 'increase' },
    { name: 'Bounce Rate', stat: '1.2%', icon: XCircle, change: '-0.2% this month', changeType: 'decrease' },
    { name: 'Scheduled', stat: '450', icon: Clock, change: '12 pending', changeType: 'neutral' },
  ];

  const channels = [
    { name: 'Email', sent: '850K', successRate: '99.1%', icon: Mail, color: 'text-blue-500' },
    { name: 'SMS', sent: '210K', successRate: '97.4%', icon: MessageSquare, color: 'text-green-500' },
    { name: 'WhatsApp', sent: '95K', successRate: '96.8%', icon: Smartphone, color: 'text-green-600' },
    { name: 'Push', sent: '45K', successRate: '92.5%', icon: Bell, color: 'text-purple-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Notifications Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overview of cross-channel communication delivery and metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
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
                      item.changeType === 'increase' ? 'text-green-600' :
                      item.changeType === 'decrease' ? 'text-red-600' : 'text-gray-500'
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Channel Performance</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {channels.map((channel) => (
              <div key={channel.name} className="p-6 flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`p-2 rounded-lg bg-gray-50 ${channel.color}`}>
                    <channel.icon className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">{channel.name}</p>
                    <p className="text-sm text-gray-500">Sent: {channel.sent}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{channel.successRate}</p>
                  <p className="text-xs text-gray-500">Success Rate</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Deliveries</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center space-x-4">
                  <div className={`h-2 w-2 rounded-full ${i % 3 === 0 ? 'bg-yellow-400' : 'bg-green-400'}`} />
                  <div className="flex-1 min-w-0 flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {i % 2 === 0 ? 'Order Confirmation' : 'Password Reset'}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>{i % 2 === 0 ? 'Email' : 'SMS'}</span>
                      <span>•</span>
                      <span>{i * 2}m ago</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <button className="w-full text-center text-sm font-medium text-blue-600 hover:text-blue-500">
                View all logs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
