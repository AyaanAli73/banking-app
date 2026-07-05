'use client';

import { AlertTriangle, ShieldAlert, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const ALERTS = [
  { id: 'al_01', type: 'critical', message: 'Massive transfer attempt ($2.5M) flagged on Account #9822', time: 'Just now', user: 'System' },
  { id: 'al_02', type: 'warning', message: 'Multiple failed login attempts from distinct IPs', time: '4 mins ago', user: 'AuthGuard' },
  { id: 'al_03', type: 'warning', message: 'Credit Score drop below 500 threshold for user usr_491', time: '12 mins ago', user: 'RiskEngine' },
];

export default function FraudMonitor() {
  const [alerts, setAlerts] = useState(ALERTS);

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="bg-slate-900 px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-x-3 text-white">
          <ShieldAlert className="h-6 w-6 text-red-400" />
          <h2 className="text-lg font-semibold tracking-wide">Fraud & Risk Monitor</h2>
        </div>
        <div className="flex items-center gap-x-2 text-xs font-medium bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700">
          <Activity className="h-4 w-4 text-emerald-400 animate-pulse" />
          Live Monitoring Active
        </div>
      </div>

      <div className="p-6 flex-1 bg-slate-50/50">
        <div className="space-y-4">
          <AnimatePresence>
            {alerts.length === 0 && (
               <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 text-slate-500 text-sm">
                 <ShieldAlert className="h-10 w-10 text-emerald-400 mx-auto mb-3 opacity-50" />
                 No active fraud alerts. System secure.
               </motion.div>
            )}
            
            {alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                className={`flex gap-x-4 p-4 rounded-xl border ${
                  alert.type === 'critical' 
                    ? 'bg-red-50/50 border-red-200' 
                    : 'bg-amber-50/50 border-amber-200'
                }`}
              >
                <div className={`mt-0.5 ${alert.type === 'critical' ? 'text-red-500' : 'text-amber-500'}`}>
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">{alert.message}</p>
                  <p className="text-xs text-slate-500 mt-1">Source: {alert.user} • {alert.time}</p>
                </div>
                <div className="flex flex-col justify-center">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => resolveAlert(alert.id)}
                    className="px-3 py-1.5 bg-white text-slate-700 font-medium text-xs rounded-md shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    Investigate
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
