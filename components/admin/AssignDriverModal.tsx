'use client';

import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { mockDrivers } from '@/lib/mock-data';
import type { Driver } from '@/lib/types';
import { Star } from 'lucide-react';

interface AssignDriverModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingId: string | null;
  onAssign: (bookingId: string, driver: Driver) => void;
}

function DriverInitials({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');
  return (
    <div className="w-10 h-10 rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/30 flex items-center justify-center shrink-0">
      <span className="text-[#f59e0b] text-sm font-bold">{initials}</span>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`w-3 h-3 ${star <= Math.round(rating) ? 'text-[#f59e0b] fill-[#f59e0b]' : 'text-slate-600'}`}
        />
      ))}
      <span className="text-xs text-slate-400 ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export default function AssignDriverModal({
  isOpen,
  onClose,
  bookingId,
  onAssign,
}: AssignDriverModalProps) {
  const availableDrivers = mockDrivers.filter((driver) => driver.isOnDuty);

  function handleAssign(driver: Driver) {
    if (!bookingId) return;
    onAssign(bookingId, driver);
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Assign a Driver" maxWidth="md">
      {availableDrivers.length === 0 ? (
        <p className="text-slate-400 text-sm text-center py-4">No drivers are currently on duty.</p>
      ) : (
        <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
          {availableDrivers.map((driver) => (
            <div
              key={driver.id}
              className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#1e293b] border border-[#334155]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <DriverInitials name={driver.fullName} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white truncate">{driver.fullName}</p>
                  <StarRating rating={driver.rating} />
                  <p className="text-xs text-slate-500">{driver.totalTrips} trips completed</p>
                </div>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleAssign(driver)}
                className="shrink-0"
              >
                Assign
              </Button>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
