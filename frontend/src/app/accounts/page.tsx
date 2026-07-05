'use client';

import { WalletCards, Plus, CreditCard, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const ACCOUNTS = [
  { id: 'acc_01', type: 'Checking', name: 'Everyday Checking', balance: '$300,000.00', number: '•••• 4209', status: 'Active', color: 'blue' },
  { id: 'acc_02', type: 'Savings', name: 'High-Yield Savings', balance: '$120,400.00', number: '•••• 8812', status: 'Active', color: 'emerald' },
  { id: 'acc_03', type: 'Investment', name: 'Wealth Portfolio', balance: '$85,200.50', number: '•••• 1993', status: 'Active', color: 'indigo' },
];

export default function AccountsPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
            My Accounts
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal and investment accounts.
          </p>
        </div>
        <button className="flex items-center gap-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-500 transition-colors shadow-sm">
          <Plus className="h-4 w-4" />
          Open Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {ACCOUNTS.map((acc, i) => (
          <motion.div 
            key={acc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group cursor-pointer"
          >
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-10 transition-transform duration-500 group-hover:scale-150 ${acc.color === 'blue' ? 'bg-blue-500' : acc.color === 'emerald' ? 'bg-emerald-500' : 'bg-indigo-500'}`} />
            
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className={`p-2 rounded-lg ${acc.color === 'blue' ? 'bg-blue-50 text-blue-600' : acc.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>
                <WalletCards className="h-6 w-6" />
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">
                {acc.type}
              </span>
            </div>

            <div className="relative z-10">
              <p className="text-sm font-medium text-slate-500">{acc.name}</p>
              <h2 className="text-3xl font-bold text-slate-900 mt-1 mb-4">{acc.balance}</h2>
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span className="flex items-center gap-x-1 font-mono bg-slate-50 px-2 py-1 rounded">
                  <CreditCard className="h-4 w-4" /> {acc.number}
                </span>
                <span className="text-emerald-600 font-medium text-xs bg-emerald-50 px-2 py-1 rounded-full">
                  {acc.status}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex-1">
         <h2 className="text-lg font-semibold text-slate-900 mb-6">Recent Activity (All Accounts)</h2>
         <div className="text-center py-16 text-slate-500">
            <p>Select an account above to view detailed transaction history.</p>
         </div>
      </div>
    </div>
  );
}
