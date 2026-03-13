'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, DollarSign, Navigation } from 'lucide-react';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';

interface JobAlertProps {
  isVisible: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export default function JobAlert({ isVisible, onAccept, onDecline }: JobAlertProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            key="job-alert-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-30"
          />

          {/* Slide-up panel */}
          <motion.div
            key="job-alert-panel"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed bottom-0 left-0 right-0 z-40 bg-[#0f172a] border-t-2 border-[#f59e0b] rounded-t-3xl p-6 shadow-2xl"
          >
            {/* Drag handle */}
            <div className="w-12 h-1 bg-[#334155] rounded-full mx-auto mb-5" />

            {/* Header */}
            <div className="flex items-center gap-2 mb-5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] animate-pulse" />
              <h3 className="text-lg font-bold text-white">New Ride Request</h3>
            </div>

            {/* Job Details */}
            <div className="bg-[#1e293b] rounded-2xl p-4 mb-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Customer</span>
                <span className="text-sm font-semibold text-white">Adaeze Okoye</span>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Pickup</p>
                  <p className="text-sm text-white font-medium">Ikeja, Lagos</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-slate-400">Drop-off</p>
                  <p className="text-sm text-white font-medium">Victoria Island, Lagos</p>
                </div>
              </div>

              <div className="border-t border-[#334155] pt-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Navigation className="w-4 h-4" />
                  <span className="text-sm">14.5 km</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-[#f59e0b]" />
                  <span className="text-lg font-bold text-[#f59e0b]">
                    {formatCurrency(7250)}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="danger" size="lg" className="flex-1" onClick={onDecline}>
                Decline
              </Button>
              <Button variant="primary" size="lg" className="flex-1" onClick={onAccept}>
                Accept Ride
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
