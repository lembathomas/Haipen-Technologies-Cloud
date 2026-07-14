import React from 'react';
import { DollarSign, FileText, CheckCircle } from 'lucide-react';

export default function HrPayroll() {
  const payrollRuns = [
    { id: 'PR-2026-07', period: 'July 1 - July 31, 2026', status: 'Draft', amount: '$430,250.00', employees: 142 },
    { id: 'PR-2026-06', period: 'June 1 - June 30, 2026', status: 'Paid', amount: '$425,100.00', employees: 140 },
    { id: 'PR-2026-05', period: 'May 1 - May 31, 2026', status: 'Paid', amount: '$425,100.00', employees: 140 },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payroll Processing</h1>
          <p className="mt-1 text-sm text-gray-500">Run and manage employee payroll cycles.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          <DollarSign className="h-4 w-4 mr-2" />
          Run New Payroll
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Recent Payroll Runs</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {payrollRuns.map((run) => (
            <div key={run.id} className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between hover:bg-gray-50 transition-colors">
              <div className="mb-4 sm:mb-0">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="text-sm font-bold text-gray-900">{run.period}</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    run.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {run.status}
                  </span>
                </div>
                <p className="text-sm text-gray-500">{run.id} • {run.employees} employees processed</p>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Total Net Pay</p>
                  <p className="text-lg font-bold text-gray-900">{run.amount}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors" title="View Summary">
                    <FileText className="h-5 w-5" />
                  </button>
                  {run.status === 'Draft' && (
                    <button className="p-2 text-gray-400 hover:text-green-600 transition-colors" title="Approve & Pay">
                      <CheckCircle className="h-5 w-5" />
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
