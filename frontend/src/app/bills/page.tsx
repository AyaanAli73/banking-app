'use client';

import { Receipt, Zap, Wifi, Home, Search, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const BILLERS = [
  { name: 'City Power & Light', category: 'Electricity', icon: Zap, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { name: 'Global Net ISP', category: 'Internet', icon: Wifi, color: 'text-blue-600', bg: 'bg-blue-50' },
  { name: 'Metro Water Dept', category: 'Utility', icon: Home, color: 'text-cyan-600', bg: 'bg-cyan-50' },
];

export default function BillsPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Bill Payments
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Pay registered billers instantly from your checking accounts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Billers List */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8"
        >
           <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-x-2">
               <Receipt className="h-5 w-5 text-blue-600" /> Registered Billers
             </h2>
             <button className="text-sm font-semibold text-blue-600 hover:text-blue-500">Add Biller</button>
           </div>

           <div className="relative mb-6">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
             <input type="text" placeholder="Search billers..." className="w-full pl-9 pr-3 py-2.5 rounded-lg border-0 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-blue-600 text-sm" />
           </div>

           <div className="space-y-4">
             {BILLERS.map((biller, i) => (
               <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/50 transition-colors cursor-pointer group">
                 <div className="flex items-center gap-x-4">
                   <div className={`p-3 rounded-lg ${biller.bg} ${biller.color}`}>
                     <biller.icon className="h-5 w-5" />
                   </div>
                   <div>
                     <p className="font-semibold text-slate-900">{biller.name}</p>
                     <p className="text-xs text-slate-500">{biller.category}</p>
                   </div>
                 </div>
                 <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
               </div>
             ))}
           </div>
        </motion.div>

        {/* Right: Quick Pay Widget */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 text-white flex flex-col"
        >
           <h2 className="text-lg font-semibold mb-6">Quick Pay</h2>
           
           <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 mb-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-16 h-16 bg-red-500 opacity-20 rounded-bl-full" />
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-xs font-semibold text-red-400 uppercase tracking-wide">Due in 3 Days</p>
                 <p className="font-semibold text-slate-100 mt-1">City Power & Light</p>
               </div>
               <p className="text-xl font-bold">$124.50</p>
             </div>
           </div>

           <form className="space-y-4 mt-auto">
             <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Pay From</label>
                <select className="block w-full rounded-md border-0 py-2.5 px-3 bg-slate-800 text-white ring-1 ring-inset ring-slate-700 focus:ring-2 focus:ring-blue-500 sm:text-sm">
                  <option>Everyday Checking (•••• 4209)</option>
                </select>
             </div>
             
             <motion.button
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center bg-blue-600 text-white py-3.5 px-4 rounded-xl font-semibold shadow-md hover:bg-blue-500 transition-colors mt-4"
              >
                Pay $124.50 Now
              </motion.button>
           </form>
        </motion.div>

      </div>
    </div>
  );
}
