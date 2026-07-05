import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';

interface TotalBalanceProps {
  balance?: number;
}

export default function TotalBalance({ balance = 42850 }: TotalBalanceProps) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-blue-900 p-6 sm:p-8 text-white shadow-xl relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-3xl transition-transform duration-700 group-hover:scale-150" />
      
      <div className="relative z-10">
        <h2 className="text-sm font-medium text-blue-200 tracking-wide uppercase">Total Available Balance</h2>
        
        <div className="mt-4 flex items-baseline gap-x-2">
          <span className="text-4xl sm:text-5xl font-bold tracking-tight">
            ${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="text-sm font-medium text-blue-200">USD</span>
        </div>
        
        <div className="mt-6 flex flex-wrap gap-4 sm:gap-6">
          <div className="flex items-center gap-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <ArrowUpRight className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">+$5,400.00</p>
              <p className="text-xs text-blue-200">Income</p>
            </div>
          </div>
          
          <div className="flex items-center gap-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/20 text-red-400">
              <ArrowDownRight className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">-$1,250.00</p>
              <p className="text-xs text-blue-200">Expenses</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative chart line */}
      <div className="absolute bottom-0 right-0 p-4 opacity-50 text-blue-400/50">
        <TrendingUp className="h-24 w-24" />
      </div>
    </div>
  );
}
