import React from 'react';
import { Plus, ShoppingCart, Truck, CheckCircle } from 'lucide-react';

export default function ErpPurchaseOrders() {
  const purchaseOrders = [
    { id: 'PO-1004', supplier: 'TechTronics Inc.', date: '2026-07-14', status: 'Draft', total: '$14,500.00', items: 12 },
    { id: 'PO-1003', supplier: 'Global Logistics Supply', date: '2026-07-12', status: 'Approved', total: '$3,200.00', items: 5 },
    { id: 'PO-1002', supplier: 'Office Essentials Co.', date: '2026-07-08', status: 'Received', total: '$850.00', items: 3 },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Purchase Orders</h1>
          <p className="mt-1 text-sm text-gray-500">Manage procurement and supplier orders.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create PO
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Purchase Orders</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {purchaseOrders.map((po) => (
            <div key={po.id} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between hover:bg-gray-50 transition-colors">
              <div className="mb-4 sm:mb-0">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="text-sm font-bold text-gray-900">{po.id}</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    po.status === 'Received' ? 'bg-green-100 text-green-800' :
                    po.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {po.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{po.supplier} • {po.date} • {po.items} items</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Total</p>
                  <p className="text-lg font-bold text-gray-900">{po.total}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="View Order">
                    <ShoppingCart className="h-5 w-5" />
                  </button>
                  {po.status === 'Draft' && (
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Approve">
                      <CheckCircle className="h-5 w-5" />
                    </button>
                  )}
                  {po.status === 'Approved' && (
                    <button className="p-2 text-gray-400 hover:text-purple-600 transition-colors" title="Receive Goods">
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
