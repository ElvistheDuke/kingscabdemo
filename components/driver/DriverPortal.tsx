'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import DutyToggle from '@/components/driver/DutyToggle';
import JobAlert from '@/components/driver/JobAlert';
import EarningsChart from '@/components/driver/EarningsChart';
import Badge from '@/components/ui/Badge';
import { mockDrivers } from '@/lib/mock-data';

const currentDriver = mockDrivers[0];

export default function DriverPortal() {
  const [isOnDuty, setIsOnDuty] = useState(currentDriver.isOnDuty);
  const [hasIncomingJob, setHasIncomingJob] = useState(false);
  const [acceptedJob, setAcceptedJob] = useState(false);
  const jobTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isOnDuty && !acceptedJob) {
      jobTimerRef.current = setTimeout(() => setHasIncomingJob(true), 3000);
    } else {
      if (jobTimerRef.current) clearTimeout(jobTimerRef.current);
      if (!isOnDuty) setHasIncomingJob(false);
    }
    return () => {
      if (jobTimerRef.current) clearTimeout(jobTimerRef.current);
    };
  }, [isOnDuty, acceptedJob]);

  function handleToggleDuty() {
    setIsOnDuty((prev) => !prev);
    setAcceptedJob(false);
    setHasIncomingJob(false);
  }

  function handleAcceptJob() {
    setHasIncomingJob(false);
    setAcceptedJob(true);
  }

  function handleDeclineJob() {
    setHasIncomingJob(false);
    // Simulate another job arriving after 5s
    setTimeout(() => setHasIncomingJob(true), 5000);
  }

  const initials = currentDriver.fullName
    .split(' ')
    .map((p) => p[0])
    .join('');

  return (
    <section className="min-h-screen px-4 sm:px-6 py-10 max-w-md mx-auto">
      {/* Driver Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-full bg-[#f59e0b]/20 border-2 border-[#f59e0b]/40 flex items-center justify-center shrink-0">
          <span className="text-[#f59e0b] text-xl font-bold">{initials}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-white">{currentDriver.fullName}</h1>
          <p className="text-sm text-slate-400">{currentDriver.phoneNumber}</p>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant={isOnDuty ? 'online' : 'offline'}>
              {isOnDuty ? 'Online' : 'Offline'}
            </Badge>
            <span className="text-xs text-slate-500">{currentDriver.totalTrips} trips</span>
          </div>
        </div>
      </div>

      {/* Accepted Job Banner */}
      <AnimatePresence>
        {acceptedJob && (
          <motion.div
            key="accepted-banner"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center gap-3 bg-green-900/30 border border-green-500/30 rounded-2xl p-4 mb-6"
          >
            <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-green-400">Ride Accepted</p>
              <p className="text-xs text-slate-400">Proceed to Ikeja to pick up Adaeze Okoye.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Duty Toggle */}
      <div className="mb-6">
        <DutyToggle isOnDuty={isOnDuty} onToggle={handleToggleDuty} />
      </div>

      {/* Online hint */}
      {isOnDuty && !acceptedJob && !hasIncomingJob && (
        <p className="text-center text-xs text-slate-500 mb-6 animate-pulse">
          Waiting for incoming ride requests...
        </p>
      )}

      {/* Earnings Chart */}
      <EarningsChart />

      {/* Job Alert */}
      <JobAlert
        isVisible={hasIncomingJob}
        onAccept={handleAcceptJob}
        onDecline={handleDeclineJob}
      />
    </section>
  );
}
