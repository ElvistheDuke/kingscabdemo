'use client';

import { motion } from 'framer-motion';
import { Power, Wifi } from 'lucide-react';
import Button from '@/components/ui/Button';

interface DutyToggleProps {
  isOnDuty: boolean;
  onToggle: () => void;
}

export default function DutyToggle({ isOnDuty, onToggle }: DutyToggleProps) {
  return (
    <div
      className={`rounded-2xl border p-6 flex flex-col items-center gap-5 transition-colors duration-300 ${
        isOnDuty
          ? 'bg-green-900/20 border-green-500/40'
          : 'bg-[#1e293b] border-[#334155]'
      }`}
    >
      {/* Status indicator */}
      <div className="flex items-center gap-2">
        {isOnDuty ? (
          <>
            <motion.div
              className="w-2.5 h-2.5 rounded-full bg-green-400"
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            />
            <Wifi className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-semibold">You are Online</span>
          </>
        ) : (
          <>
            <div className="w-2.5 h-2.5 rounded-full bg-slate-500" />
            <Power className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 text-sm font-semibold">You are Offline</span>
          </>
        )}
      </div>

      {/* Large pill toggle */}
      <button
        onClick={onToggle}
        aria-label={isOnDuty ? 'Go offline' : 'Go online'}
        className={`relative flex items-center w-28 h-14 rounded-full border-2 px-1.5 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#f59e0b] ${
          isOnDuty
            ? 'bg-green-500 border-green-400 justify-end'
            : 'bg-[#0f172a] border-[#334155] justify-start'
        }`}
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
        >
          <Power className={`w-5 h-5 ${isOnDuty ? 'text-green-500' : 'text-slate-400'}`} />
        </motion.div>
      </button>

      <Button
        variant={isOnDuty ? 'danger' : 'primary'}
        size="md"
        onClick={onToggle}
        className="w-full"
      >
        {isOnDuty ? 'Go Offline' : 'Go Online'}
      </Button>
    </div>
  );
}
