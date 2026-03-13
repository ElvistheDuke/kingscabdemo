'use client';

import { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import AssignDriverModal from '@/components/admin/AssignDriverModal';
import { mockBookings } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';
import type { Booking, BookingStatus, Driver } from '@/lib/types';

type SortableField = 'customerName' | 'status' | 'vehicleType' | 'estimatedFareInNaira';

const vehicleTypeLabels: Record<Booking['vehicleType'], string> = {
  standard: 'Standard',
  executive: 'Executive',
  'kings-van': 'Kings Van',
};

const statusVariantMap: Record<BookingStatus, 'pending' | 'dispatched' | 'arrived' | 'completed'> = {
  pending: 'pending',
  dispatched: 'dispatched',
  arrived: 'arrived',
  completed: 'completed',
};

function SortIcon({
  field,
  sortField,
  sortDirection,
}: {
  field: SortableField;
  sortField: SortableField | null;
  sortDirection: 'asc' | 'desc';
}) {
  if (sortField !== field) return <ChevronsUpDown className="w-3 h-3 text-slate-600" />;
  return sortDirection === 'asc' ? (
    <ChevronUp className="w-3 h-3 text-[#f59e0b]" />
  ) : (
    <ChevronDown className="w-3 h-3 text-[#f59e0b]" />
  );
}

export default function BookingsTable() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [sortField, setSortField] = useState<SortableField | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);

  function handleSortToggle(field: SortableField) {
    if (sortField === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  }

  function getSortedBookings(): Booking[] {
    if (!sortField) return bookings;
    return [...bookings].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });
  }

  function handleOpenAssign(bookingId: string) {
    setSelectedBookingId(bookingId);
    setIsAssignModalOpen(true);
  }

  function handleAssign(bookingId: string, driver: Driver) {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId
          ? { ...booking, driverName: driver.fullName, status: 'dispatched' as BookingStatus }
          : booking,
      ),
    );
  }

  const sortedBookings = getSortedBookings();

  const thClass = 'px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider';
  const tdClass = 'px-4 py-4 text-sm text-slate-300';

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto rounded-2xl border border-[#1e293b]">
        <table className="w-full">
          <thead className="bg-[#1e293b]">
            <tr>
              {(
                [
                  { label: 'Guest Name', field: 'customerName' as SortableField },
                  { label: 'Phone', field: null },
                  { label: 'Pickup', field: null },
                  { label: 'Drop-off', field: null },
                  { label: 'Vehicle', field: 'vehicleType' as SortableField },
                  { label: 'Fare (₦)', field: 'estimatedFareInNaira' as SortableField },
                  { label: 'Status', field: 'status' as SortableField },
                  { label: 'Action', field: null },
                ] as { label: string; field: SortableField | null }[]
              ).map(({ label, field }) => (
                <th
                  key={label}
                  className={thClass}
                  onClick={field ? () => handleSortToggle(field) : undefined}
                  style={{ cursor: field ? 'pointer' : 'default' }}
                >
                  <span className="flex items-center gap-1">
                    {label}
                    {field && (
                      <SortIcon
                        field={field}
                        sortField={sortField}
                        sortDirection={sortDirection}
                      />
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-[#0f172a] divide-y divide-[#1e293b]">
            {sortedBookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-[#1e293b]/50 transition-colors">
                <td className={tdClass}>
                  <p className="font-medium text-white">{booking.customerName}</p>
                  <p className="text-xs text-slate-500 font-mono">{booking.id}</p>
                </td>
                <td className={tdClass}>{booking.customerPhone}</td>
                <td className={tdClass}>{booking.pickupLocation}</td>
                <td className={tdClass}>{booking.dropoffLocation}</td>
                <td className={tdClass}>{vehicleTypeLabels[booking.vehicleType]}</td>
                <td className={`${tdClass} font-semibold text-[#f59e0b]`}>
                  {formatCurrency(booking.estimatedFareInNaira)}
                </td>
                <td className={tdClass}>
                  <Badge variant={statusVariantMap[booking.status]}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </Badge>
                </td>
                <td className={tdClass}>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleOpenAssign(booking.id)}
                    disabled={booking.status !== 'pending'}
                  >
                    Assign Driver
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Stack */}
      <div className="lg:hidden flex flex-col gap-3">
        {sortedBookings.map((booking) => (
          <div
            key={booking.id}
            className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-4 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-white">{booking.customerName}</p>
                <p className="text-xs text-slate-500 font-mono">{booking.id}</p>
              </div>
              <Badge variant={statusVariantMap[booking.status]}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-slate-400">Phone</p>
                <p className="text-white">{booking.customerPhone}</p>
              </div>
              <div>
                <p className="text-slate-400">Vehicle</p>
                <p className="text-white">{vehicleTypeLabels[booking.vehicleType]}</p>
              </div>
              <div>
                <p className="text-slate-400">From</p>
                <p className="text-white">{booking.pickupLocation}</p>
              </div>
              <div>
                <p className="text-slate-400">To</p>
                <p className="text-white">{booking.dropoffLocation}</p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#f59e0b] font-bold text-sm">
                {formatCurrency(booking.estimatedFareInNaira)}
              </span>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handleOpenAssign(booking.id)}
                disabled={booking.status !== 'pending'}
              >
                Assign Driver
              </Button>
            </div>
          </div>
        ))}
      </div>

      <AssignDriverModal
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        bookingId={selectedBookingId}
        onAssign={handleAssign}
      />
    </>
  );
}
