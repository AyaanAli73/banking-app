'use client';

import { Globe2, ArrowRightLeft, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function FxExchangePage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Global FX Exchange
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Convert currencies and make cross-border transfers at real-time rates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Converter Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 relative overflow-hidden"
        >
           <h2 className="text-lg font-semibold text-slate-900 mb-6 flex items-center gap-x-2">
             <Globe2 className="h-5 w-5 text-blue-600" /> Convert Funds
           </h2>

           <div className="space-y-6 relative">
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">You Send</label>
                <div className="flex items-center justify-between">
                  <select className="bg-transparent border-0 text-xl font-bold text-slate-900 focus:ring-0 cursor-pointer">
                    <option>USD - US Dollar</option>
                    <option>EUR - Euro</option>
                  </select>
                  <input type="text" className="bg-transparent border-0 text-right text-2xl font-bold text-slate-900 focus:ring-0 w-32" placeholder="1000.00" />
                </div>
             </div>

             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-blue-600 text-white p-2 rounded-full border-4 border-white shadow-sm cursor-pointer hover:bg-blue-500 transition-colors">
               <ArrowRightLeft className="h-5 w-5 rotate-90" />
             </div>

             <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Recipient Gets</label>
                <div className="flex items-center justify-between">
                  <select className="bg-transparent border-0 text-xl font-bold text-slate-900 focus:ring-0 cursor-pointer">
                    <option>EUR - Euro</option>
                    <option>GBP - British Pound</option>
                  </select>
                  <input type="text" className="bg-transparent border-0 text-right text-2xl font-bold text-slate-900 focus:ring-0 w-32" placeholder="940.00" readOnly />
                </div>
             </div>
           </div>

           <div className="mt-6 flex justify-between text-sm text-slate-600 bg-slate-100 p-4 rounded-lg">
             <span>Exchange Rate</span>
             <span className="font-semibold text-slate-900">1 USD = 0.94 EUR</span>
           </div>

           <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full mt-6 flex items-center justify-center gap-x-2 bg-blue-600 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:bg-blue-500 transition-colors"
            >
              Confirm Conversion
            </motion.button>
        </motion.div>

        {/* Live Rates */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900 rounded-2xl border border-slate-800 p-6 sm:p-8 text-white"
        >
          <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-semibold flex items-center gap-x-2">
               <TrendingUp className="h-5 w-5 text-emerald-400" /> Live Market Rates
             </h2>
             <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">Base: USD</span>
          </div>

          <div className="space-y-4">
            {[
              { currency: 'EUR', rate: '0.9412', trend: 'up' },
              { currency: 'GBP', rate: '0.7930', trend: 'down' },
              { currency: 'INR', rate: '83.504', trend: 'up' },
              { currency: 'JPY', rate: '153.21', trend: 'up' },
            ].map((fx, i) => (
               <div key={i} className="flex justify-between items-center p-4 bg-slate-800/50 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer border border-slate-700/50">
                 <div className="flex items-center gap-x-4">
                   <div className="h-10 w-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-slate-300">
                     {fx.currency.charAt(0)}
                   </div>
                   <div>
                     <p className="font-semibold">{fx.currency}</p>
                   </div>
                 </div>
                 <div className="text-right">
                   <p className="font-mono text-lg">{fx.rate}</p>
                   <p className={`text-xs font-semibold ${fx.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                     {fx.trend === 'up' ? '+0.12%' : '-0.05%'}
                   </p>
                 </div>
               </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
