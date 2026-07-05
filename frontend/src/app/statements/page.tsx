'use client';

import { FileText, Download, Filter, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_STATEMENT = [
  { id: '1', date: '2026-10-24', desc: 'Uber Rides', type: 'WITHDRAWAL', amount: '-$24.50', balance: '$42,850.00' },
  { id: '2', date: '2026-10-22', desc: 'Transfer from Savings', type: 'TRANSFER', amount: '+$500.00', balance: '$42,874.50' },
  { id: '3', date: '2026-10-21', desc: 'Whole Foods Market', type: 'WITHDRAWAL', amount: '-$145.20', balance: '$42,374.50' },
  { id: '4', date: '2026-10-15', desc: 'Salary Deposit (TechCorp Inc)', type: 'DEPOSIT', amount: '+$4,200.00', balance: '$42,519.70' },
  { id: '5', date: '2026-10-01', desc: 'Monthly EMI Deduction', type: 'EMI_DEBIT', amount: '-$2,145.50', balance: '$38,319.70' },
];

export default function StatementsPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-y-4">
        <div>
          <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
            Account Statements
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Generate and download your transaction history.
          </p>
        </div>
        
        <div className="flex items-center gap-x-3">
           <button className="flex items-center gap-x-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm">
             <Download className="h-4 w-4" /> CSV
           </button>
           <button className="flex items-center gap-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-500 transition-colors shadow-sm">
             <Download className="h-4 w-4" /> PDF Report
           </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col flex-1 mb-8">
        
        {/* Filters Bar */}
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-[200px]">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
             <input type="text" placeholder="Search description..." className="w-full pl-9 pr-3 py-2 rounded-md border-0 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 text-sm" />
          </div>
          
          <div className="flex items-center gap-x-2">
            <span className="text-sm font-medium text-slate-700">Account:</span>
            <select className="rounded-md border-0 py-2 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 text-sm bg-white">
               <option>Checking (•••• 4209)</option>
            </select>
          </div>

          <div className="flex items-center gap-x-2">
            <span className="text-sm font-medium text-slate-700">Period:</span>
            <input type="date" className="rounded-md border-0 py-2 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 text-sm bg-white" />
            <span className="text-slate-400">-</span>
            <input type="date" className="rounded-md border-0 py-2 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 text-sm bg-white" />
          </div>

          <button className="p-2 bg-slate-200 text-slate-600 rounded-md hover:bg-slate-300 transition-colors">
            <Filter className="h-4 w-4" />
          </button>
        </div>

        {/* Data Table */}
        <div className="flex-1 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead className="bg-white">
              <tr>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Description</th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Type</th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Amount</th>
                <th scope="col" className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {MOCK_STATEMENT.map((row, i) => (
                <motion.tr 
                  key={row.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{row.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{row.desc}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                      {row.type}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold text-right ${row.amount.startsWith('+') ? 'text-emerald-600' : 'text-slate-900'}`}>
                    {row.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 text-right">{row.balance}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
