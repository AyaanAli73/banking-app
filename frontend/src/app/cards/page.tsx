'use client';

import { CreditCard, Snowflake, Settings2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CardsPage() {
  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Card Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          View, manage, and secure your digital and physical cards.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left: The Digital Card */}
        <div className="flex justify-center items-start">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="w-96 h-60 rounded-2xl p-6 relative overflow-hidden shadow-2xl flex flex-col justify-between"
            style={{
              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
              color: 'white'
            }}
          >
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50 pointer-events-none" />
            
            {/* NFC Icon & Bank Name */}
            <div className="flex justify-between items-center relative z-10">
              <span className="text-lg font-bold tracking-widest text-slate-200">VAULTBANK</span>
              <svg className="w-8 h-8 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>

            {/* Chip */}
            <div className="relative z-10 my-2">
              <div className="w-12 h-9 bg-yellow-200/80 rounded-md border border-yellow-400/50 flex flex-col justify-between overflow-hidden opacity-90">
                 <div className="w-full border-b border-yellow-400/30 h-1/3"></div>
                 <div className="w-full border-b border-yellow-400/30 h-1/3"></div>
              </div>
            </div>

            {/* Card Number */}
            <div className="relative z-10 mt-auto">
              <p className="font-mono text-2xl tracking-widest text-slate-200 drop-shadow-md">
                4209 8812 1993 0045
              </p>
              <div className="flex justify-between items-end mt-4">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">Cardholder</p>
                  <p className="font-semibold text-sm tracking-widest uppercase">John Doe</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest">Valid Thru</p>
                  <p className="font-mono text-sm tracking-widest">12/28</p>
                </div>
                <div className="flex items-center">
                   <div className="w-8 h-8 bg-red-500 rounded-full mix-blend-screen opacity-80" />
                   <div className="w-8 h-8 bg-yellow-500 rounded-full mix-blend-screen -ml-4 opacity-80" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: Controls */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8"
        >
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Security & Settings</h2>
          
          <div className="space-y-6">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Snowflake className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Freeze Card</p>
                  <p className="text-xs text-slate-500">Temporarily block all transactions</p>
                </div>
              </div>
              <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-slate-200 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2">
                <span className="translate-x-0 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Settings2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Daily Spending Limit</p>
                  <p className="text-xs text-slate-500">Currently set to $1,000.00</p>
                </div>
              </div>
              <button className="text-sm font-semibold text-blue-600 hover:text-blue-500">Edit</button>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-x-4">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Online Transactions</p>
                  <p className="text-xs text-slate-500">Allow payments on e-commerce sites</p>
                </div>
              </div>
              <button className="relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-blue-600 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2">
                <span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"></span>
              </button>
            </div>

          </div>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <button className="w-full flex items-center justify-center bg-slate-900 text-white py-3 px-4 rounded-xl font-semibold shadow-md hover:bg-slate-800 transition-colors">
              Request Replacement Card
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
