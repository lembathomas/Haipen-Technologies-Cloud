import React from 'react';
import { Plus, Tag, Truck, CheckCircle } from 'lucide-react';

export default function ErpSalesOrders() {
  const salesOrders = [
    { id: 'SO-5022', customer: 'Acme Corp', date: '2026-07-14', status: 'Draft', total: '$4,200.00', items: 15 },
    { id: 'SO-5021', customer: 'Stark Industries', date: '2026-07-13', status: 'Confirmed', total: '$12,500.00', items: 42 },
    { id: 'SO-5020', customer: 'Wayne Enterprises', date: '2026-07-10', status: 'Shipped', total: '$8,950.00', items: 24 },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Sales Orders</h1>
          <p className="mt-1 text-sm text-gray-500">Manage customer orders and fulfillment.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create SO
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Sales Orders</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {salesOrders.map((so) => (
            <div key={so.id} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between hover:bg-gray-50 transition-colors">
              <div className="mb-4 sm:mb-0">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="text-sm font-bold text-gray-900">{so.id}</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    so.status === 'Shipped' ? 'bg-green-100 text-green-800' :
                    so.status === 'Confirmed' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {so.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{so.customer} • {so.date} • {so.items} items</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Total</p>
                  <p className="text-lg font-bold text-gray-900">{so.total}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="View Order">
                    <Tag className="h-5 w-5" />
                  </button>
                  {so.status === 'Draft' && (
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Confirm">
                      <CheckCircle className="h-5 w-5" />
                    </button>
                  )}
                  {so.status === 'Confirmed' && (
                    <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors" title="Ship Order">
                      <Truck className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
