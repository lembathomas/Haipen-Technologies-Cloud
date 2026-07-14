import React from 'react';
import { Users, Target, CheckCircle2, TrendingUp, Calendar as CalendarIcon, Briefcase } from 'lucide-react';

export default function CrmDashboard() {
  const stats = [
    { name: 'Total Contacts', stat: '2,845', icon: Users, change: '+124 this month', changeType: 'increase' },
    { name: 'Active Deals', stat: '42', icon: Briefcase, change: '12 near closing', changeType: 'increase' },
    { name: 'Pipeline Value', stat: '$1.2M', icon: TrendingUp, change: '+$140k this quarter', changeType: 'increase' },
    { name: 'Tasks Completed', stat: '128', icon: CheckCircle2, change: '84% completion rate', changeType: 'neutral' },
  ];

  const upcomingMeetings = [
    { id: 1, title: 'Product Demo - Stark Industries', time: 'Today, 2:00 PM', type: 'Meeting' },
    { id: 2, title: 'Follow-up Call - Wayne Enterprises', time: 'Tomorrow, 10:30 AM', type: 'Call' },
    { id: 3, title: 'Quarterly Review - Acme Corp', time: 'Tomorrow, 3:00 PM', type: 'Review' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">CRM Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Overview of sales pipeline, contacts, and upcoming tasks.</p>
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="px-6 py-5 border-b border-gray-200">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Sales Pipeline</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {['Prospecting', 'Qualification', 'Proposal', 'Negotiation'].map((stage, index) => (
                <div key={stage}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{stage}</span>
                    <span className="text-gray-500">{10 - index * 2} deals</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${(10 - index * 2) * 10}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl shadow-sm">
          <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-medium leading-6 text-gray-900">Upcoming Agenda</h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-500">View Calendar</button>
          </div>
          <ul className="divide-y divide-gray-200">
            {upcomingMeetings.map((meeting) => (
              <li key={meeting.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center">
                      <CalendarIcon className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{meeting.title}</p>
                    <p className="text-sm text-gray-500 truncate">{meeting.time}</p>
                  </div>
                  <div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {meeting.type}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
