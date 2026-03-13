export interface User {
  id: string;
  fullName: string;
  phoneNumber: string;
  email: string;
  role: 'customer' | 'driver' | 'admin';
  isLoggedIn: boolean;
}

export interface Driver extends User {
  vehicleId: string;
  isOnDuty: boolean;
  rating: number;
  totalTrips: number;
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  plateNumber: string;
  type: 'standard' | 'executive' | 'kings-van';
  driverId: string | null;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  driverName: string | null;
  vehicleType: 'standard' | 'executive' | 'kings-van';
  pickupLocation: string;
  dropoffLocation: string;
  estimatedDistanceInKm: number;
  estimatedFareInNaira: number;
  status: 'pending' | 'dispatched' | 'arrived' | 'completed';
  createdAt: string;
}

export interface RateConfig {
  standardRatePerKm: number;
  executiveRatePerKm: number;
  kingsVanRatePerKm: number;
  surgeMultiplier: number;
}

export type AuthModalStep = 'form' | 'success';

export type BookingStep = 1 | 3 | 4;

export type AppTab = 'booking' | 'admin' | 'driver';

export type VehicleType = 'standard' | 'executive' | 'kings-van';

export type BookingStatus = 'pending' | 'dispatched' | 'arrived' | 'completed';
