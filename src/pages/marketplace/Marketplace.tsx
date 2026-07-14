import React from 'react';
import { ShoppingBag, Star, Download, Search, Filter, CheckCircle } from 'lucide-react';

export default function Marketplace() {
  const apps = [
    { name: 'Slack Integration', provider: 'Haipen Cloud', rating: 4.8, reviews: 124, installed: true, icon: 'S' },
    { name: 'Salesforce Sync', provider: 'DataFlow Inc.', rating: 4.5, reviews: 89, installed: false, icon: 'SF' },
    { name: 'Advanced HR Analytics', provider: 'Haipen Cloud', rating: 4.9, reviews: 210, installed: false, icon: 'HR' },
    { name: 'Shopify Connector', provider: 'E-Comm Tools', rating: 4.2, reviews: 56, installed: false, icon: 'Sh' },
    { name: 'Zendesk Support', provider: 'Haipen Cloud', rating: 4.7, reviews: 142, installed: true, icon: 'Z' },
    { name: 'Mailchimp Marketing', provider: 'MarketingPros', rating: 4.6, reviews: 93, installed: false, icon: 'M' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">App Marketplace</h1>
          <p className="mt-1 text-sm text-gray-500">Discover and install extensions, themes, and third-party integrations.</p>
        </div>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-xl text-sm focus:ring-blue-500 focus:border-blue-500 shadow-sm"
            placeholder="Search for apps, themes, or add-ons..."
          />
        </div>
        <select className="border border-gray-300 rounded-xl text-sm px-4 focus:ring-blue-500 focus:border-blue-500 shadow-sm bg-white">
          <option>All Categories</option>
          <option>Marketing</option>
          <option>Sales & CRM</option>
          <option>Productivity</option>
          <option>Finance</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {apps.map((app) => (
          <div key={app.name} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-inner">
                  {app.icon}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900 leading-tight">{app.name}</h3>
                  <p className="text-sm text-gray-500">{app.provider}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center mb-6">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm font-medium text-gray-700">{app.rating}</span>
              </div>
              <span className="mx-2 text-gray-300">•</span>
              <span className="text-sm text-gray-500">{app.reviews} reviews</span>
            </div>

            <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-sm font-medium text-gray-900">Free</span>
              {app.installed ? (
                <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-green-700 bg-green-50 cursor-default">
                  <CheckCircle className="h-4 w-4 mr-1.5" />
                  Installed
                </button>
              ) : (
                <button className="inline-flex items-center px-3 py-1.5 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                  <Download className="h-4 w-4 mr-1.5" />
                  Install App
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
