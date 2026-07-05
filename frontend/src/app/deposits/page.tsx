'use client';

import { PiggyBank, Calendar, Percent, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DepositsPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Fixed Deposits
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Grow your wealth with guaranteed returns and flexible tenures.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Open FD Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8"
        >
           <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-x-2">
             <PiggyBank className="h-5 w-5 text-emerald-600" /> Open New Deposit
           </h2>

           <form className="space-y-6">
             <div>
                <label className="block text-sm font-medium leading-6 text-slate-900 mb-2">Deposit Amount (USD)</label>
                <div className="relative rounded-md shadow-sm">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <span className="text-slate-500 sm:text-sm">$</span>
                  </div>
                  <input
                    type="number"
                    className="block w-full rounded-md border-0 py-3 pl-8 pr-12 text-slate-900 text-lg font-semibold ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-emerald-600"
                    placeholder="5000.00"
                  />
                </div>
             </div>

             <div>
                <label className="block text-sm font-medium leading-6 text-slate-900 mb-2">Tenure</label>
                <div className="grid grid-cols-3 gap-3">
                  {['6 Months', '1 Year', '2 Years'].map((term, i) => (
                    <div key={term} className={`p-3 text-center rounded-lg cursor-pointer border-2 transition-all ${i === 1 ? 'border-emerald-600 bg-emerald-50 text-emerald-700 font-semibold' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}>
                      {term}
                    </div>
                  ))}
                </div>
             </div>

             <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500">Interest Rate (p.a.)</span>
                 <span className="font-semibold text-emerald-600 flex items-center gap-x-1"><Percent className="h-3 w-3"/> 7.50%</span>
               </div>
               <div className="flex justify-between text-sm">
                 <span className="text-slate-500">Maturity Date</span>
                 <span className="font-medium text-slate-900 flex items-center gap-x-1"><Calendar className="h-3 w-3"/> Nov 15, 2027</span>
               </div>
               <div className="pt-3 border-t border-slate-200 flex justify-between">
                 <span className="font-medium text-slate-900">Maturity Amount</span>
                 <span className="font-bold text-lg text-slate-900">$5,375.00</span>
               </div>
             </div>

             <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-x-2 bg-slate-900 text-white py-3.5 px-4 rounded-xl font-semibold shadow-md hover:bg-slate-800 transition-colors"
              >
                Create Deposit
              </motion.button>
           </form>
        </motion.div>

        {/* Active Deposits List */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <div className="bg-emerald-600 rounded-2xl shadow-md p-6 text-white relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10" />
             <ShieldCheck className="h-8 w-8 text-emerald-200 mb-4" />
             <p className="text-emerald-100 text-sm font-medium">Total Locked Assets</p>
             <h2 className="text-3xl font-bold mt-1">$25,000.00</h2>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex-1">
             <h2 className="text-lg font-semibold text-slate-900 mb-4">Active Deposits</h2>
             
             <div className="space-y-4">
               {/* Mock active deposit item */}
               <div className="p-4 border border-slate-200 rounded-xl hover:border-emerald-300 transition-colors group cursor-pointer">
                 <div className="flex justify-between items-start mb-2">
                   <div>
                     <span className="text-xs font-semibold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">ACTIVE</span>
                     <p className="font-semibold text-slate-900 mt-2">FD - 2 Years Plan</p>
                   </div>
                   <p className="font-bold text-lg text-slate-900">$25,000.00</p>
                 </div>
                 <div className="flex justify-between text-xs text-slate-500 mt-4">
                   <span className="flex items-center gap-x-1"><Percent className="h-3 w-3" /> 8.00% p.a.</span>
                   <span className="flex items-center gap-x-1">Matures: Jan 2028</span>
                 </div>
                 <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3">
                   <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                 </div>
               </div>
             </div>

          </div>
        </motion.div>

      </div>
    </div>
  );
}
