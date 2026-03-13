'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import BookingFlow from '@/components/booking/BookingFlow';
import CommandCenter from '@/components/admin/CommandCenter';
import DriverPortal from '@/components/driver/DriverPortal';
import type { AppTab } from '@/lib/types';

export default function Home() {
  const [activeTab, setActiveTab] = useState<AppTab>('booking');

  return (
    <main className="min-h-screen bg-[#0f172a]">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {activeTab === 'booking' && <BookingFlow />}
            {activeTab === 'admin' && <CommandCenter />}
            {activeTab === 'driver' && <DriverPortal />}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
