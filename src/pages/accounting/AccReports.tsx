import React from 'react';
import { FileText, Download } from 'lucide-react';

export default function AccReports() {
  const reports = [
    { id: 'trial-balance', name: 'Trial Balance', description: 'Summary of all account balances to ensure debits equal credits.' },
    { id: 'income-statement', name: 'Income Statement (P&L)', description: 'Summary of revenues, costs, and expenses over a specific period.' },
    { id: 'balance-sheet', name: 'Balance Sheet', description: 'Snapshot of assets, liabilities, and equity at a specific point in time.' },
    { id: 'cash-flow', name: 'Cash Flow Statement', description: 'Overview of cash inflows and outflows from operations, investing, and financing.' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Financial Reports</h1>
        <p className="mt-1 text-sm text-gray-500">Generate and download core accounting reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div key={report.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:border-blue-300 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{report.name}</h3>
              </div>
              <p className="text-sm text-gray-600 mb-6">{report.description}</p>
            </div>
            
            <div className="flex justify-end gap-3 border-t border-gray-100 pt-4 mt-auto">
              <button className="text-sm font-medium text-gray-600 hover:text-gray-900 px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors">
                View
              </button>
              <button className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 px-3 py-1.5 rounded-md hover:bg-blue-50 transition-colors">
                <Download className="h-4 w-4" />
                Export
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
