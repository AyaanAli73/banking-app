'use client';

import { useState } from 'react';
import TotalBalance from '@/components/widgets/TotalBalance';
import RecentTransactions from '@/components/widgets/RecentTransactions';
import QuickTransfer from '@/components/widgets/QuickTransfer';

export default function Dashboard() {
  const [balance, setBalance] = useState(300000);

  const handleTransfer = (amount: number) => {
    setBalance(prev => prev - amount);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Welcome back, Alex
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Here is what's happening with your accounts today.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        
        {/* Left Column (Wider on Desktop) */}
        <div className="lg:col-span-2 flex flex-col gap-6 lg:gap-8">
          <TotalBalance balance={balance} />
          <RecentTransactions />
        </div>

        {/* Right Column (Narrower on Desktop) */}
        <div className="flex flex-col gap-6 lg:gap-8">
          <QuickTransfer onTransfer={handleTransfer} />
          
          {/* Example of an extra informational widget */}
          <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-semibold mb-2">Upgrade to Premium</h3>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                Get 2.5% cashback on all international transfers and priority 24/7 customer support.
              </p>
              <button className="text-sm font-semibold text-slate-900 bg-white rounded-md px-4 py-2 hover:bg-slate-100 transition-colors w-full">
                Learn more
              </button>
            </div>
            {/* Background decoration */}
            <div className="absolute right-0 bottom-0 h-32 w-32 translate-x-8 translate-y-8 rounded-full bg-blue-500/20 blur-2xl" />
          </div>
        </div>

      </div>
    </div>
  );
}
