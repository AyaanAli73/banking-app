'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  WalletCards, 
  ArrowRightLeft, 
  Landmark, 
  FileText, 
  Settings, 
  LogOut,
  Shield,
  CreditCard,
  Globe2,
  PiggyBank,
  Receipt
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Accounts', href: '/accounts', icon: WalletCards },
  { name: 'Cards', href: '/cards', icon: CreditCard },
  { name: 'Transfers', href: '/transfers', icon: ArrowRightLeft },
  { name: 'FX Exchange', href: '/exchange', icon: Globe2 },
  { name: 'Fixed Deposits', href: '/deposits', icon: PiggyBank },
  { name: 'Bill Pay', href: '/bills', icon: Receipt },
  { name: 'Loans', href: '/loans', icon: Landmark },
  { name: 'Statements', href: '/statements', icon: FileText },
  { name: 'Admin Panel', href: '/admin', icon: Shield },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="flex h-full w-64 flex-col bg-slate-900 border-r border-slate-800 text-slate-300 transition-all duration-300">
      {/* Branding */}
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-800 bg-slate-900/50">
        <Landmark className="h-8 w-8 text-blue-500" />
        <span className="ml-3 text-xl font-semibold text-white tracking-tight">VaultBank</span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col overflow-y-auto px-4 py-6">
        <ul role="list" className="flex flex-1 flex-col gap-y-7">
          <li>
            <div className="text-xs font-semibold leading-6 text-slate-500 uppercase tracking-wider mb-2">Main Menu</div>
            <ul role="list" className="-mx-2 space-y-1">
              {navigation.map((item) => {
                const isCurrent = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`
                        group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-medium transition-colors
                        ${isCurrent 
                          ? 'bg-blue-600/10 text-blue-400' 
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                        }
                      `}
                    >
                      <item.icon
                        className={`h-5 w-5 shrink-0 ${isCurrent ? 'text-blue-500' : 'text-slate-500 group-hover:text-slate-300'}`}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>

          <li className="mt-auto">
             <div className="text-xs font-semibold leading-6 text-slate-500 uppercase tracking-wider mb-2">Preferences</div>
             <ul role="list" className="-mx-2 space-y-1">
                <li>
                  <Link
                    href="#"
                    className="group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-medium text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
                  >
                    <Settings className="h-5 w-5 shrink-0 text-slate-500 group-hover:text-slate-300" aria-hidden="true" />
                    Settings
                  </Link>
                </li>
                <li>
                  <button
                    className="w-full group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-medium text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                  >
                    <LogOut className="h-5 w-5 shrink-0 text-slate-500 group-hover:text-red-400" aria-hidden="true" />
                    Log out
                  </button>
                </li>
             </ul>
          </li>
        </ul>
      </nav>
    </div>
  );
}
