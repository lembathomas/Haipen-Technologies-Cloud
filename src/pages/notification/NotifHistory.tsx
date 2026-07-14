import React, { useState } from 'react';
import { Search, Filter, Calendar, Mail, MessageSquare, Smartphone, Bell, CheckCircle, XCircle } from 'lucide-react';

export default function NotifHistory() {
  const [filter, setFilter] = useState('All');

  const history = [
    { id: 'msg-1234', recipient: 'john.doe@example.com', channel: 'Email', type: 'Welcome Email', status: 'Delivered', time: '10:45 AM, Today', icon: Mail },
    { id: 'msg-1235', recipient: '+1 (555) 019-2831', channel: 'SMS', type: 'OTP Verification', status: 'Delivered', time: '10:30 AM, Today', icon: MessageSquare },
    { id: 'msg-1236', recipient: '+1 (555) 998-1122', channel: 'WhatsApp', type: 'Order Update', status: 'Read', time: '09:15 AM, Today', icon: Smartphone },
    { id: 'msg-1237', recipient: 'Device-A8B9C', channel: 'Push', type: 'New Message', status: 'Failed', time: '08:00 AM, Today', icon: Bell },
    { id: 'msg-1238', recipient: 'jane.smith@example.com', channel: 'Email', type: 'Invoice', status: 'Sent', time: 'Yesterday', icon: Mail },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Delivery History</h1>
        <p className="mt-1 text-sm text-gray-500">View real-time delivery logs across all notification channels.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-4 items-center justify-between bg-gray-50">
          <div className="relative rounded-md shadow-sm max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md border py-2"
              placeholder="Search recipients, subject, or message ID..."
            />
          </div>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <select
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
              defaultValue="All Channels"
            >
              <option>All Channels</option>
              <option>Email</option>
              <option>SMS</option>
              <option>WhatsApp</option>
              <option>Push</option>
            </select>
            <button className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              <Calendar className="h-4 w-4 mr-2 text-gray-400" />
              Date Range
            </button>
          </div>
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Recipient
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Channel / Template
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Time
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {history.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{log.recipient}</div>
                  <div className="text-xs text-gray-500">ID: {log.id}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm text-gray-900">
                    <log.icon className="h-4 w-4 mr-2 text-gray-400" />
                    {log.type}
                  </div>
                  <div className="text-xs text-gray-500 ml-6">{log.channel}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {log.time}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {log.status === 'Failed' ? (
                      <XCircle className="h-4 w-4 text-red-500 mr-1.5" />
                    ) : (
                      <CheckCircle className={`h-4 w-4 mr-1.5 ${
                        log.status === 'Read' ? 'text-blue-500' : 'text-green-500'
                      }`} />
                    )}
                    <span className={`text-sm font-medium ${
                      log.status === 'Failed' ? 'text-red-600' : 
                      log.status === 'Read' ? 'text-blue-600' : 'text-green-600'
                    }`}>
                      {log.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
