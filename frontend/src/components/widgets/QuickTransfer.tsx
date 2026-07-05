'use client';

import { Send, Users } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface QuickTransferProps {
  onTransfer?: (amount: number) => void;
}

export default function QuickTransfer({ onTransfer }: QuickTransferProps) {
  const [amount, setAmount] = useState('');
  const [success, setSuccess] = useState(false);
  
  const handleSend = () => {
    const val = parseFloat(amount);
    if (!isNaN(val) && val > 0) {
      if (onTransfer) onTransfer(val);
      setAmount('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }
  };

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Quick Transfer</h2>
      </div>

      {/* Recent Contacts */}
      <div className="mb-6">
        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 block">Recent Contacts</label>
        <div className="flex gap-x-4 overflow-x-auto pb-2 scrollbar-hide">
          {['Emma', 'James', 'Olivia', 'New'].map((name, i) => (
            <button key={name} className="flex flex-col items-center gap-y-2 group shrink-0">
              <div className={`h-12 w-12 rounded-full flex items-center justify-center border-2 transition-all ${
                name === 'New' 
                  ? 'border-dashed border-slate-300 bg-slate-50 text-slate-400 group-hover:border-blue-400 group-hover:text-blue-500' 
                  : 'border-transparent bg-slate-100 group-hover:ring-2 group-hover:ring-blue-500 group-hover:ring-offset-2'
              }`}>
                {name === 'New' ? <Users className="h-5 w-5" /> : <span className="text-sm font-medium text-slate-700">{name.charAt(0)}</span>}
              </div>
              <span className="text-xs font-medium text-slate-600">{name}</span>
            </button>
          ))}
        </div>
      </div>

      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
        <div>
          <label htmlFor="amount" className="block text-sm font-medium leading-6 text-slate-900">Amount (USD)</label>
          <div className="relative mt-2 rounded-md shadow-sm">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-slate-500 sm:text-sm">$</span>
            </div>
            <input
              type="text"
              name="amount"
              id="amount"
              className="block w-full rounded-md border-0 py-2.5 pl-7 pr-12 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 transition-shadow"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
              <span className="text-slate-500 sm:text-sm" id="price-currency">
                USD
              </span>
            </div>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          type="button"
          onClick={handleSend}
          className={`w-full flex items-center justify-center gap-x-2 rounded-md px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md ${
            success ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-blue-600 hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
          }`}
        >
          {success ? 'Sent Successfully!' : 'Send Money'}
          {!success && <Send className="h-4 w-4" />}
        </motion.button>
      </form>
    </div>
  );
}
