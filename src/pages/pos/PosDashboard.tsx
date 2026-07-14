import React from 'react';
import { Monitor, CreditCard, Banknote, Clock, History, BarChart2, TrendingUp, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PosDashboard() {
  const stats = [
    { name: 'Today\'s Sales', stat: '$3,240.50', icon: Banknote, change: '+5.4%', changeType: 'increase', color: 'bg-green-100 text-green-600' },
    { name: 'Transactions', stat: '142', icon: CreditCard, change: '+12%', changeType: 'increase', color: 'bg-blue-100 text-blue-600' },
    { name: 'Avg. Order Value', stat: '$22.82', icon: BarChart2, change: '-1.2%', changeType: 'decrease', color: 'bg-amber-100 text-amber-600' },
    { name: 'Active Registers', stat: '3/4', icon: Monitor, change: '1 offline', changeType: 'neutral', color: 'bg-indigo-100 text-indigo-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Point of Sale (POS)</h1>
          <p className="mt-1 text-sm text-gray-500">Overview of store registers, retail transactions, and daily metrics.</p>
        </div>
        <div className="flex gap-3">
          <Link 
            to="/pos/orders" 
            className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <History className="h-4 w-4 mr-2 text-gray-500" />
            Transactions
          </Link>
          <Link 
            to="/pos/terminal" 
            className="inline-flex items-center justify-center rounded-xl border border-transparent bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-95"
          >
            <Monitor className="h-4 w-4 mr-2" />
            Launch Terminal
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((item) => (
          <div key={item.name} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="flex items-center justify-between mb-4">
              <div className={`flex items-center justify-center h-12 w-12 rounded-xl ${item.color}`}>
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className={`flex items-center space-x-1 text-sm font-semibold ${
                item.changeType === 'increase' ? 'text-green-600' :
                item.changeType === 'decrease' ? 'text-red-600' : 'text-gray-500'
              }`}>
                {item.changeType === 'increase' && <TrendingUp className="h-4 w-4" />}
                <span>{item.change}</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{item.name}</p>
              <p className="text-3xl font-bold text-gray-900">{item.stat}</p>
            </div>
            <div className="absolute -bottom-4 -right-4 text-gray-50 opacity-0 group-hover:opacity-10 transition-opacity">
              <item.icon className="h-32 w-32" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-900">Active Registers</h3>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</button>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              { id: 'REG-01', name: 'Front Counter 1', status: 'Active', cashier: 'Jane Doe', openedAt: '08:00 AM', sales: '$1,245.00' },
              { id: 'REG-02', name: 'Front Counter 2', status: 'Active', cashier: 'John Smith', openedAt: '08:15 AM', sales: '$980.50' },
              { id: 'REG-03', name: 'Self Checkout 1', status: 'Active', cashier: 'Self Service', openedAt: '07:30 AM', sales: '$1,015.00' },
              { id: 'REG-04', name: 'Cafe Counter', status: 'Offline', cashier: '-', openedAt: '-', sales: '$0.00' },
            ].map((reg) => (
              <div key={reg.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors group">
                <div className="flex items-center">
                  <div className={`p-3 rounded-2xl border flex-shrink-0 ${reg.status === 'Active' ? 'border-green-200 bg-green-50 text-green-600' : 'border-gray-200 bg-gray-50 text-gray-400'}`}>
                    <Monitor className="h-6 w-6" />
                  </div>
                  <div className="ml-4">
                    <div className="flex items-center mb-1">
                      <p className="text-sm font-bold text-gray-900 mr-2">{reg.name}</p>
                      {reg.status === 'Active' ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-green-100 text-green-700">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse"></span>
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
                          Offline
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 mr-3">{reg.id}</span>
                      <span className="flex items-center"><Users className="h-3 w-3 mr-1" /> {reg.cashier}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{reg.sales}</p>
                  <p className="mt-1 text-xs text-gray-500 flex items-center justify-end">
                    <Clock className="h-3 w-3 mr-1" />
                    {reg.status === 'Active' ? `Opened ${reg.openedAt}` : 'Closed'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-5 border-b border-gray-200 bg-gray-50/50">
            <h3 className="text-lg font-bold text-gray-900">Recent Transactions</h3>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 p-2">
            {[
              { id: 'ORD-124', amount: '$42.50', items: 3, time: '2 mins ago', type: 'Credit Card' },
              { id: 'ORD-123', amount: '$4.99', items: 1, time: '15 mins ago', type: 'Cash' },
              { id: 'ORD-122', amount: '$24.00', items: 2, time: '32 mins ago', type: 'Mobile Pay' },
              { id: 'ORD-121', amount: '$115.75', items: 5, time: '1 hour ago', type: 'Credit Card' },
              { id: 'ORD-120', amount: '$9.50', items: 1, time: '1.5 hours ago', type: 'Cash' },
            ].map(tx => (
              <div key={tx.id} className="p-3 flex items-center justify-between hover:bg-gray-50 rounded-xl cursor-pointer">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Banknote className="h-4 w-4" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-semibold text-gray-900">{tx.amount}</p>
                    <p className="text-xs text-gray-500">{tx.items} items • {tx.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded mb-1">{tx.id}</p>
                  <p className="text-xs text-gray-400">{tx.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-100">
            <Link to="/pos/orders" className="w-full flex items-center justify-center py-2 px-4 border border-gray-200 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
              View All History <ArrowUpRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
