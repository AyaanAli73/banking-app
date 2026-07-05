import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';

const transactions = [
  {
    id: 'TX-8921',
    type: 'deposit',
    title: 'Salary Deposit',
    date: 'Today, 09:41 AM',
    amount: '+$4,200.00',
    status: 'Completed',
  },
  {
    id: 'TX-8920',
    type: 'withdrawal',
    title: 'Apple Store',
    date: 'Yesterday, 18:20 PM',
    amount: '-$199.00',
    status: 'Completed',
  },
  {
    id: 'TX-8919',
    type: 'withdrawal',
    title: 'Uber Rides',
    date: 'Oct 24, 14:15 PM',
    amount: '-$24.50',
    status: 'Pending',
  },
  {
    id: 'TX-8918',
    type: 'deposit',
    title: 'Transfer from Savings',
    date: 'Oct 22, 10:00 AM',
    amount: '+$500.00',
    status: 'Completed',
  },
  {
    id: 'TX-8917',
    type: 'withdrawal',
    title: 'Whole Foods Market',
    date: 'Oct 21, 19:30 PM',
    amount: '-$145.20',
    status: 'Completed',
  },
];

export default function RecentTransactions() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Recent Transactions</h2>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors">
          View all
        </button>
      </div>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-sm font-medium text-slate-500">
              <th className="pb-3 font-medium">Transaction</th>
              <th className="pb-3 font-medium hidden sm:table-cell">Date</th>
              <th className="pb-3 font-medium hidden md:table-cell">Status</th>
              <th className="pb-3 font-medium text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((tx) => (
              <tr key={tx.id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-x-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${tx.type === 'deposit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                      {tx.type === 'deposit' ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{tx.title}</p>
                      <p className="text-xs text-slate-500 sm:hidden mt-0.5">{tx.date}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 text-sm text-slate-500 hidden sm:table-cell">{tx.date}</td>
                <td className="py-4 hidden md:table-cell">
                  <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                    tx.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' : 'bg-amber-50 text-amber-700 ring-amber-600/20'
                  }`}>
                    {tx.status}
                  </span>
                </td>
                <td className={`py-4 text-sm font-semibold text-right ${tx.type === 'deposit' ? 'text-emerald-600' : 'text-slate-900'}`}>
                  {tx.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
