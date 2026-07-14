import React from 'react';
import { Save, Mail, MessageSquare, Smartphone, Bell } from 'lucide-react';

export default function NotifSettings() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Notification Settings</h1>
        <p className="mt-1 text-sm text-gray-500">Configure your third-party providers for cross-channel delivery.</p>
      </div>

      <div className="space-y-6">
        {/* Email Settings */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center">
            <Mail className="h-5 w-5 text-gray-400 mr-2" />
            <h3 className="text-lg font-medium leading-6 text-gray-900">Email Delivery (SMTP / SendGrid)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Provider</label>
              <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border">
                <option>SendGrid</option>
                <option>AWS SES</option>
                <option>Custom SMTP</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">API Key</label>
              <input type="password" placeholder="SG.xxxxxxxxxxxxxx" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border py-2 px-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">From Email Address</label>
              <input type="email" placeholder="noreply@yourdomain.com" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border py-2 px-3" />
            </div>
          </div>
        </div>

        {/* SMS Settings */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center">
            <MessageSquare className="h-5 w-5 text-gray-400 mr-2" />
            <h3 className="text-lg font-medium leading-6 text-gray-900">SMS Delivery (Twilio)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Account SID</label>
              <input type="text" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border py-2 px-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Auth Token</label>
              <input type="password" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border py-2 px-3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Sender Number</label>
              <input type="text" placeholder="+1234567890" className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border py-2 px-3" />
            </div>
          </div>
        </div>

        {/* WhatsApp Settings */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center">
            <Smartphone className="h-5 w-5 text-gray-400 mr-2" />
            <h3 className="text-lg font-medium leading-6 text-gray-900">WhatsApp Business API</h3>
          </div>
          <div className="p-6">
            <p className="text-sm text-gray-500 mb-4">Connect your Meta App to send WhatsApp template messages.</p>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              Connect Meta Account
            </button>
          </div>
        </div>

        {/* Push Settings */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center">
            <Bell className="h-5 w-5 text-gray-400 mr-2" />
            <h3 className="text-lg font-medium leading-6 text-gray-900">Push Notifications (Firebase)</h3>
          </div>
          <div className="p-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Firebase Server Key</label>
              <textarea rows={3} className="mt-1 focus:ring-blue-500 focus:border-blue-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md border py-2 px-3"></textarea>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <button className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            <Save className="h-4 w-4 mr-2" />
            Save Configuration
          </button>
        </div>
      </div>
    </div>
  );
}
