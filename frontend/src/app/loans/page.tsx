'use client';

import { Landmark, CalendarDays, CheckCircle, Percent } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoansPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Loan Services
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your active loans and apply for new financing options.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Active Loan Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-900 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none" />
          
          <div className="relative z-10 flex items-center justify-between mb-8">
            <h2 className="text-lg font-semibold tracking-wide flex items-center gap-x-2">
              <Landmark className="h-5 w-5 text-indigo-400" />
              Active Home Loan
            </h2>
            <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-x-1">
              <CheckCircle className="h-3 w-3" />
              In Good Standing
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-6 mb-8">
             <div>
               <p className="text-sm text-slate-400 font-medium mb-1">Outstanding Principal</p>
               <p className="text-3xl font-bold tracking-tight">$245,000.00</p>
             </div>
             <div>
               <p className="text-sm text-slate-400 font-medium mb-1">Next EMI Due</p>
               <p className="text-xl font-bold text-indigo-200 mt-2">$2,145.50</p>
               <p className="text-xs text-slate-400 mt-1 flex items-center gap-x-1">
                 <CalendarDays className="h-3 w-3" /> Nov 15, 2026
               </p>
             </div>
          </div>

          <div className="relative z-10">
             <div className="flex justify-between text-xs text-slate-300 mb-2">
               <span>Paid: $55,000</span>
               <span>Total: $300,000</span>
             </div>
             <div className="w-full bg-slate-800 rounded-full h-2">
               <div className="bg-indigo-500 h-2 rounded-full" style={{ width: '18.3%' }}></div>
             </div>
          </div>
        </motion.div>

        {/* Apply for Loan Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col"
        >
          <div className="flex items-center gap-x-3 mb-6">
             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
               <Percent className="h-5 w-5" />
             </div>
             <h2 className="text-lg font-semibold text-slate-900">Apply for a New Loan</h2>
          </div>

          <form className="space-y-5 flex-1">
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-sm font-medium leading-6 text-slate-900 mb-1">Loan Type</label>
                  <select className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm">
                    <option>Personal</option>
                    <option>Vehicle</option>
                    <option>Education</option>
                  </select>
               </div>
               <div>
                  <label className="block text-sm font-medium leading-6 text-slate-900 mb-1">Disbursement Account</label>
                  <select className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm">
                    <option>Checking (•••• 4209)</option>
                  </select>
               </div>
            </div>

            <div>
              <label className="block text-sm font-medium leading-6 text-slate-900 mb-1">Principal Amount (USD)</label>
              <div className="relative rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  className="block w-full rounded-md border-0 py-2.5 pl-8 pr-12 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm"
                  placeholder="10000"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium leading-6 text-slate-900 mb-1">Tenure (Months)</label>
              <input
                type="number"
                className="block w-full rounded-md border-0 py-2.5 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 sm:text-sm"
                placeholder="36"
              />
            </div>

            <p className="text-xs text-slate-500 mt-2">
              * The standard interest rate (e.g., 8.5% p.a.) will be applied automatically based on market variables upon review. By applying, you agree to an immediate KYC and credit check.
            </p>

            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full mt-auto flex items-center justify-center bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:bg-blue-500 transition-colors"
            >
              Submit Application
            </motion.button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}
