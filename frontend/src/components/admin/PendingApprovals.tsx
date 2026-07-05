'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserCheck, FileSignature, CheckCircle, XCircle } from 'lucide-react';

const MOCK_KYC = [
  { id: 'usr_812', name: 'James Wilson', type: 'Passport', submitted: '10 mins ago' },
  { id: 'usr_813', name: 'Sarah Chen', type: 'Driver License', submitted: '25 mins ago' },
];

const MOCK_LOANS = [
  { id: 'ln_401', user: 'Michael Scott', amount: '$45,000', purpose: 'Home Renovation' },
  { id: 'ln_402', user: 'Pam Beesly', amount: '$12,000', purpose: 'Vehicle' },
];

export default function PendingApprovals() {
  const [kycQueue, setKycQueue] = useState(MOCK_KYC);
  const [loanQueue, setLoanQueue] = useState(MOCK_LOANS);

  const handleKycAction = (id: string) => {
    setKycQueue((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLoanAction = (id: string) => {
    setLoanQueue((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      
      {/* KYC Queue */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-x-3 mb-6">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <UserCheck className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">KYC Verifications</h2>
          <span className="ml-auto bg-slate-100 text-slate-600 py-1 px-2.5 rounded-full text-xs font-semibold">
            {kycQueue.length} Pending
          </span>
        </div>

        <ul className="space-y-3">
          <AnimatePresence>
            {kycQueue.length === 0 && (
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-sm text-slate-500 text-center py-8"
              >
                Queue is empty.
              </motion.p>
            )}
            {kycQueue.map((item) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-slate-900 text-sm">{item.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.type} • {item.submitted}</p>
                </div>
                <div className="flex gap-x-2">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleKycAction(item.id)}
                    className="p-1.5 text-emerald-600 hover:bg-emerald-100 rounded-md transition-colors"
                  >
                    <CheckCircle className="h-5 w-5" />
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleKycAction(item.id)}
                    className="p-1.5 text-red-600 hover:bg-red-100 rounded-md transition-colors"
                  >
                    <XCircle className="h-5 w-5" />
                  </motion.button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      {/* Loan Reviews */}
      <div className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
        <div className="flex items-center gap-x-3 mb-6">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <FileSignature className="h-5 w-5" />
          </div>
          <h2 className="text-lg font-semibold text-slate-900">Loan Applications</h2>
          <span className="ml-auto bg-slate-100 text-slate-600 py-1 px-2.5 rounded-full text-xs font-semibold">
            {loanQueue.length} Pending
          </span>
        </div>

        <ul className="space-y-3">
          <AnimatePresence>
            {loanQueue.length === 0 && (
              <motion.p 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-sm text-slate-500 text-center py-8"
              >
                Queue is empty.
              </motion.p>
            )}
            {loanQueue.map((item) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-100 bg-slate-50 hover:bg-slate-100/50 transition-colors"
              >
                <div>
                  <p className="font-medium text-slate-900 text-sm">{item.user}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.amount} • {item.purpose}</p>
                </div>
                <div className="flex gap-x-2">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleLoanAction(item.id)}
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-600 font-medium text-xs rounded hover:bg-emerald-100 transition-colors"
                  >
                    Approve
                  </motion.button>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleLoanAction(item.id)}
                    className="px-3 py-1.5 bg-red-50 text-red-600 font-medium text-xs rounded hover:bg-red-100 transition-colors"
                  >
                    Reject
                  </motion.button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

    </div>
  );
}
