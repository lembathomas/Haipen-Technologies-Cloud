import React from 'react';
import { CreditCard, Download, CheckCircle2, AlertCircle } from 'lucide-react';

export default function TenantBilling() {
  const currentPlan = {
    name: 'Pro',
    price: '$49.99',
    interval: 'month',
    status: 'Active',
    nextBillingDate: 'August 14, 2026',
    features: ['Up to 50 users', 'Priority Support', 'Advanced Analytics'],
  };

  const invoices = [
    { id: 'INV-2026-001', date: 'Jul 14, 2026', amount: '$49.99', status: 'Paid' },
    { id: 'INV-2026-002', date: 'Jun 14, 2026', amount: '$49.99', status: 'Paid' },
    { id: 'INV-2026-003', date: 'May 14, 2026', amount: '$49.99', status: 'Paid' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Billing & Subscriptions</h1>
        <p className="mt-1 text-sm text-gray-500">Manage your organization's subscription plan, payment methods, and invoices.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Current Plan & Payment Method */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Current Plan Card */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h3 className="text-lg font-medium leading-6 text-gray-900 flex items-center">
                Current Plan
                <span className="ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {currentPlan.status}
                </span>
              </h3>
              <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
                Change Plan
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-baseline mb-6">
                <span className="text-4xl font-extrabold text-gray-900">{currentPlan.price}</span>
                <span className="text-lg font-medium text-gray-500 ml-1">/{currentPlan.interval}</span>
              </div>
              <p className="text-sm text-gray-600 mb-6">
                Your next charge of {currentPlan.price} will be applied to your primary payment method on <strong>{currentPlan.nextBillingDate}</strong>.
              </p>
              
              <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Plan Features</h4>
              <ul className="space-y-3">
                {currentPlan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mr-2" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
              <button className="text-sm text-red-600 font-medium hover:text-red-500">
                Cancel Subscription
              </button>
            </div>
          </div>

          {/* Payment Method Card */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium leading-6 text-gray-900">Payment Method</h3>
              <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
                Update
              </button>
            </div>
            <div className="p-6 flex items-center">
              <div className="h-12 w-16 bg-gray-100 rounded flex items-center justify-center mr-4 border border-gray-200">
                <CreditCard className="h-6 w-6 text-gray-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Visa ending in 4242</p>
                <p className="text-sm text-gray-500">Expires 12/2028</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Invoices */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-200">
              <h3 className="text-lg font-medium leading-6 text-gray-900">Billing History</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="p-4 sm:px-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{invoice.amount}</p>
                    <p className="text-xs text-gray-500">{invoice.date}</p>
                  </div>
                  <div className="flex items-center">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 mr-3">
                      {invoice.status}
                    </span>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 text-center">
              <button className="text-sm font-medium text-blue-600 hover:text-blue-500">
                View All Invoices
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
