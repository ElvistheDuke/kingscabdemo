'use client';

import { motion } from 'framer-motion';
import { CheckCircle, MapPin, Car } from 'lucide-react';
import Button from '@/components/ui/Button';
import { formatCurrency } from '@/lib/utils';
import type { Booking } from '@/lib/types';

// A decorative 21×21 QR code matrix (finder patterns in corners, static fill)
const QR_MATRIX: number[][] = [
  [1,1,1,1,1,1,1,0,1,0,1,0,0,0,1,1,1,1,1,1,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,1,0,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,0,0,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,1,1,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
  [0,0,0,0,0,0,0,0,1,1,0,1,0,1,0,0,0,0,0,0,0],
  [1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,0,1,1,0,1,1],
  [0,1,1,0,1,0,0,0,1,0,0,1,0,1,0,1,0,0,1,0,0],
  [1,1,0,1,0,1,1,0,1,1,0,0,1,0,1,1,0,1,0,1,1],
  [0,0,1,0,1,1,0,1,0,0,1,1,0,1,0,0,1,0,1,1,0],
  [1,0,1,1,0,0,1,0,1,0,0,0,1,0,1,0,1,1,0,0,1],
  [0,0,0,0,0,0,0,0,1,1,0,1,0,1,0,0,0,1,0,1,0],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,0],
  [1,0,0,0,0,0,1,0,0,1,0,0,0,1,0,1,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,1,1,1,0,1,0,0,0,0,1,0,1,0,1,0,1,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
  [1,0,0,0,0,0,1,0,0,1,0,1,0,1,0,0,0,1,0,1,0],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1],
];

const vehicleTypeLabels: Record<Booking['vehicleType'], string> = {
  standard: 'Standard',
  executive: 'Executive',
  'kings-van': 'Kings Van',
};

interface BookingTicketProps {
  booking: Booking;
  onNewBooking: () => void;
}

export default function BookingTicket({ booking, onNewBooking }: BookingTicketProps) {
  const formattedDate = new Date(booking.createdAt).toLocaleDateString('en-NG', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const formattedTime = new Date(booking.createdAt).toLocaleTimeString('en-NG', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col items-center gap-6 py-4"
    >
      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center">
        <CheckCircle className="w-12 h-12 text-green-400" />
      </div>

      <div className="text-center">
        <h2 className="text-2xl font-bold text-white">Booking Confirmed</h2>
        <p className="text-slate-400 text-sm mt-1">Your ride has been successfully booked.</p>
      </div>

      {/* Ticket Card */}
      <div className="w-full max-w-sm bg-[#1e293b] rounded-2xl border border-[#334155] overflow-hidden">
        {/* Ticket Header */}
        <div className="bg-[#f59e0b] px-5 py-3 flex items-center justify-between">
          <span className="font-bold text-[#0f172a] text-sm tracking-wide">KINGSCAB BOOKING</span>
          <Car className="w-5 h-5 text-[#0f172a]" />
        </div>

        {/* Booking ID */}
        <div className="px-5 py-4 border-b border-[#334155]">
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Booking ID</p>
          <p className="font-mono text-xl font-bold text-[#f59e0b]">{booking.id}</p>
        </div>

        {/* Details */}
        <div className="px-5 py-4 flex flex-col gap-3 border-b border-[#334155]">
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-400">From</p>
              <p className="text-sm text-white font-medium">{booking.pickupLocation}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-400">To</p>
              <p className="text-sm text-white font-medium">{booking.dropoffLocation}</p>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 grid grid-cols-2 gap-4 border-b border-[#334155]">
          <div>
            <p className="text-xs text-slate-400">Vehicle Class</p>
            <p className="text-sm text-white font-medium">{vehicleTypeLabels[booking.vehicleType]}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Distance</p>
            <p className="text-sm text-white font-medium">{booking.estimatedDistanceInKm} km</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Estimated Fare</p>
            <p className="text-sm text-[#f59e0b] font-bold">{formatCurrency(booking.estimatedFareInNaira)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Booked On</p>
            <p className="text-xs text-white font-medium">{formattedDate}</p>
            <p className="text-xs text-slate-400">{formattedTime}</p>
          </div>
        </div>

        {/* QR Code */}
        <div className="flex flex-col items-center py-5 gap-2">
          <svg
            width="140"
            height="140"
            viewBox="0 0 110 110"
            className="rounded-lg bg-white p-2"
            aria-label="Booking QR code"
          >
            {QR_MATRIX.map((row, rowIndex) =>
              row.map((cell, colIndex) =>
                cell === 1 ? (
                  <rect
                    key={`${rowIndex}-${colIndex}`}
                    x={colIndex * 5 + 2}
                    y={rowIndex * 5 + 2}
                    width={4}
                    height={4}
                    fill="#0f172a"
                  />
                ) : null,
              ),
            )}
          </svg>
          <p className="text-xs text-slate-500">Present at pickup for verification</p>
        </div>
      </div>

      <Button variant="ghost" size="md" onClick={onNewBooking} className="mt-2">
        Book Another Ride
      </Button>
    </motion.div>
  );
}
