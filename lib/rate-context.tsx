'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import type { RateConfig } from '@/lib/types';
import { defaultRateConfig } from '@/lib/mock-data';

interface RateContextValue {
  rateConfig: RateConfig;
  updateRateConfig: (updates: Partial<RateConfig>) => void;
}

const RateContext = createContext<RateContextValue | null>(null);

export function RateProvider({ children }: { children: ReactNode }) {
  const [rateConfig, setRateConfig] = useState<RateConfig>(defaultRateConfig);

  function updateRateConfig(updates: Partial<RateConfig>) {
    setRateConfig((prev) => ({ ...prev, ...updates }));
  }

  return (
    <RateContext.Provider value={{ rateConfig, updateRateConfig }}>
      {children}
    </RateContext.Provider>
  );
}

export function useRateConfig(): RateContextValue {
  const context = useContext(RateContext);
  if (!context) {
    throw new Error('useRateConfig must be used within a RateProvider');
  }
  return context;
}
