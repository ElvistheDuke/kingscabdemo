'use client';

import { motion } from 'framer-motion';
import { Crown, Calendar, LayoutDashboard, Truck } from 'lucide-react';
import type { AppTab } from '@/lib/types';

interface NavbarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const tabs: { id: AppTab; label: string; icon: React.ReactNode }[] = [
  { id: 'booking', label: 'Book a Ride', icon: <Calendar className="w-4 h-4" /> },
  { id: 'admin', label: 'Dispatch Center', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'driver', label: 'Driver Portal', icon: <Truck className="w-4 h-4" /> },
];

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0f172a]/95 backdrop-blur-sm border-b border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-[#f59e0b]" />
            <span className="text-xl font-bold tracking-widest text-[#f59e0b]">KINGSCAB</span>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 sm:gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors duration-150 rounded-lg"
                style={{ color: activeTab === tab.id ? '#f59e0b' : '#94a3b8' }}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f59e0b] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
