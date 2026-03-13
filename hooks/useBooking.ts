'use client';

import { useState } from 'react';
import type { Booking, BookingStep, VehicleType } from '@/lib/types';
import { generateBookingId } from '@/lib/utils';

interface BookingFormData {
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  time: string;
  estimatedDistanceInKm: number;
}

interface UseBookingReturn {
  currentStep: BookingStep;
  formData: BookingFormData;
  confirmedBooking: Booking | null;
  updateFormData: (updates: Partial<BookingFormData>) => void;
  advanceToStep: (step: BookingStep) => void;
  confirmBooking: (params: {
    vehicleType: VehicleType;
    fareInNaira: number;
    customerId: string;
    customerName: string;
    customerPhone: string;
  }) => void;
  resetBooking: () => void;
}

const initialFormData: BookingFormData = {
  pickupLocation: '',
  dropoffLocation: '',
  date: '',
  time: '',
  estimatedDistanceInKm: 0,
};

export function useBooking(): UseBookingReturn {
  const [currentStep, setCurrentStep] = useState<BookingStep>(1);
  const [formData, setFormData] = useState<BookingFormData>(initialFormData);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  function updateFormData(updates: Partial<BookingFormData>) {
    setFormData((prev) => ({ ...prev, ...updates }));
  }

  function advanceToStep(step: BookingStep) {
    setCurrentStep(step);
  }

  function confirmBooking(params: {
    vehicleType: VehicleType;
    fareInNaira: number;
    customerId: string;
    customerName: string;
    customerPhone: string;
  }) {
    const booking: Booking = {
      id: generateBookingId(),
      customerId: params.customerId,
      customerName: params.customerName,
      customerPhone: params.customerPhone,
      driverName: null,
      vehicleType: params.vehicleType,
      pickupLocation: formData.pickupLocation,
      dropoffLocation: formData.dropoffLocation,
      estimatedDistanceInKm: formData.estimatedDistanceInKm,
      estimatedFareInNaira: params.fareInNaira,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setConfirmedBooking(booking);
    setCurrentStep(4);
  }

  function resetBooking() {
    setCurrentStep(1);
    setFormData(initialFormData);
    setConfirmedBooking(null);
  }

  return {
    currentStep,
    formData,
    confirmedBooking,
    updateFormData,
    advanceToStep,
    confirmBooking,
    resetBooking,
  };
}
