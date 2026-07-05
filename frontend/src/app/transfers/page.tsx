'use client';

import { ArrowRightLeft, Send, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TransfersPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Transfers Hub
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Securely send money to internal accounts or saved beneficiaries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Transfer Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8"
        >
          <div className="flex items-center gap-x-3 mb-8 pb-6 border-b border-slate-100">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Send className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">New Transfer</h2>
              <p className="text-sm text-slate-500">Enter transaction details below</p>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium leading-6 text-slate-900 mb-2">From Account</label>
                <select className="block w-full rounded-md border-0 py-2.5 pl-3 pr-10 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm">
                  <option>Everyday Checking (•••• 4209)</option>
                  <option>High-Yield Savings (•••• 8812)</option>
                </select>
                <p className="mt-2 text-xs text-slate-500">Available Balance: $42,850.00</p>
              </div>
              <div>
                <label className="block text-sm font-medium leading-6 text-slate-900 mb-2">To Beneficiary (Account ID)</label>
                <input type="text" placeholder="UUID or Account Number" className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium leading-6 text-slate-900 mb-2">Amount (USD)</label>
              <div className="relative mt-2 rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="text"
                  className="block w-full rounded-md border-0 py-4 pl-8 pr-12 text-slate-900 text-lg font-semibold ring-1 ring-inset ring-slate-300 placeholder:text-slate-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 transition-shadow"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium leading-6 text-slate-900 mb-2">Transfer Note (Optional)</label>
              <textarea 
                rows={3}
                className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm" 
                placeholder="e.g. Dinner repayment"
              />
            </div>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full mt-4 flex items-center justify-center gap-x-2 bg-slate-900 text-white py-3.5 px-4 rounded-xl font-semibold shadow-md hover:bg-slate-800 transition-colors"
            >
              Execute Secure Transfer
              <ArrowRightLeft className="h-4 w-4" />
            </motion.button>
          </form>
        </motion.div>

        {/* Right: Saved Beneficiaries */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide">Saved Beneficiaries</h2>
            <button className="text-blue-600 text-sm font-medium hover:underline">Add New</button>
          </div>

          <div className="space-y-4">
            {['Alice Johnson', 'Robert Smith', 'Emma Watson'].map((name, i) => (
              <div key={i} className="flex items-center gap-x-4 p-3 bg-white rounded-xl border border-slate-200 shadow-sm cursor-pointer hover:border-blue-300 transition-colors group">
                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-semibold group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  {name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">{name}</p>
                  <p className="text-xs text-slate-500">Internal Account</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200">
             <h2 className="text-sm font-semibold text-slate-900 uppercase tracking-wide mb-4">Transfer Limits</h2>
             <div className="space-y-3">
               <div>
                 <div className="flex justify-between text-xs text-slate-500 mb-1">
                   <span>Daily Limit</span>
                   <span>$2,450 / $10,000</span>
                 </div>
                 <div className="w-full bg-slate-200 rounded-full h-1.5">
                   <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '24.5%' }}></div>
                 </div>
               </div>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
