'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Crown } from 'lucide-react';
import SearchForm from '@/components/booking/SearchForm';
import RegistrationGate from '@/components/booking/RegistrationGate';
import PriceEstimate from '@/components/booking/PriceEstimate';
import BookingTicket from '@/components/booking/BookingTicket';
import { useAuth } from '@/lib/auth-context';
import { useBooking } from '@/hooks/useBooking';
import type { VehicleType } from '@/lib/types';

export default function BookingFlow() {
  const { isLoggedIn, user } = useAuth();
  const {
    currentStep,
    formData,
    confirmedBooking,
    updateFormData,
    advanceToStep,
    confirmBooking,
    resetBooking,
  } = useBooking();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  function handleSearchSubmit(data: {
    pickupLocation: string;
    dropoffLocation: string;
    date: string;
    time: string;
  }) {
    // Simulate distance API — random 5–30 km
    const estimatedDistanceInKm = Math.floor(Math.random() * 26) + 5;
    updateFormData({ ...data, estimatedDistanceInKm });

    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
    } else {
      advanceToStep(3);
    }
  }

  function handleAuthSuccess() {
    advanceToStep(3);
  }

  function handleVehicleSelect(vehicleType: VehicleType, fareInNaira: number) {
    confirmBooking({
      vehicleType,
      fareInNaira,
      customerId: user?.id ?? 'guest',
      customerName: user?.fullName ?? 'Guest',
      customerPhone: user?.phoneNumber ?? '',
    });
  }

  return (
    <section className="min-h-screen px-4 sm:px-6 lg:px-8 py-10 max-w-2xl mx-auto">
      {/* Header — only visible on step 1 */}
      <AnimatePresence>
        {currentStep === 1 && (
          <motion.div
            key="header"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 mb-3">
              <Crown className="w-6 h-6 text-[#f59e0b]" />
              <span className="text-[#f59e0b] font-semibold uppercase tracking-widest text-sm">
                Premium Car Service
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Where would you like to go?
            </h1>
            <p className="text-slate-400 mt-2 text-sm">
              Executive rides across Lagos and Nigeria, at your service.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-6"
          >
            <SearchForm onSubmit={handleSearchSubmit} />
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <PriceEstimate
              estimatedDistanceInKm={formData.estimatedDistanceInKm}
              onSelectVehicle={handleVehicleSelect}
            />
          </motion.div>
        )}

        {currentStep === 4 && confirmedBooking && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <BookingTicket booking={confirmedBooking} onNewBooking={resetBooking} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Registration Gate Modal */}
      <RegistrationGate
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </section>
  );
}
