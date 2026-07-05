import { BarChart3, TrendingUp, Users, CreditCard } from 'lucide-react';

const stats = [
  { name: 'Total Transactions (24h)', value: '14,291', change: '+12.5%', icon: CreditCard, positive: true },
  { name: 'Active Users', value: '8,192', change: '+3.2%', icon: Users, positive: true },
  { name: 'Loan Default Rate', value: '1.2%', change: '-0.4%', icon: TrendingUp, positive: true },
  { name: 'System Load', value: '42%', change: '+5.0%', icon: BarChart3, positive: false },
];

export default function SystemReports() {
  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
            <div className="flex items-center gap-x-3 mb-4">
              <div className="p-2 bg-slate-50 text-slate-600 rounded-lg border border-slate-100">
                <stat.icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-medium text-slate-600">{stat.name}</h3>
            </div>
            <div className="flex items-baseline gap-x-3">
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
              <span className={`text-xs font-semibold ${stat.positive ? 'text-emerald-600' : 'text-amber-600'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col items-center justify-center text-center">
         <div className="h-40 w-full rounded border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center mb-4">
           <span className="text-sm text-slate-400 font-medium flex items-center gap-x-2">
             <BarChart3 className="h-5 w-5" />
             [Chart Area Placeholder]
           </span>
         </div>
         <h3 className="text-sm font-semibold text-slate-900">Transaction Volume Over Time</h3>
         <p className="text-xs text-slate-500 mt-1 max-w-sm">
           Detailed visualization of peak transaction hours to assist with capacity planning.
         </p>
      </div>
    </div>
  );
}
