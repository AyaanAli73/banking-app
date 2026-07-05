'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PendingApprovals from '@/components/admin/PendingApprovals';
import FraudMonitor from '@/components/admin/FraudMonitor';
import SystemReports from '@/components/admin/SystemReports';

type Tab = 'approvals' | 'fraud' | 'reports';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('approvals');

  const tabs: { id: Tab; label: string }[] = [
    { id: 'approvals', label: 'Pending Approvals' },
    { id: 'fraud', label: 'Fraud & Risk Monitor' },
    { id: 'reports', label: 'System Reports' },
  ];

  return (
    <div className="max-w-7xl mx-auto h-full flex flex-col">
      <div className="mb-6">
        <h1 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
          Admin Control Center
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage system operations, review applications, and monitor security.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-6">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors relative
                ${activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }
              `}
            >
              {tab.label}
              {activeTab === tab.id && (
                 <motion.div 
                   layoutId="activeTab"
                   className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                 />
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          {activeTab === 'approvals' && (
            <motion.div
              key="approvals"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <PendingApprovals />
            </motion.div>
          )}
          
          {activeTab === 'fraud' && (
            <motion.div
              key="fraud"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full max-w-4xl"
            >
              <FraudMonitor />
            </motion.div>
          )}
          
          {activeTab === 'reports' && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <SystemReports />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
