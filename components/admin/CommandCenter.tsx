import { LayoutDashboard } from 'lucide-react';
import MetricCards from '@/components/admin/MetricCards';
import BookingsTable from '@/components/admin/BookingsTable';

export default function CommandCenter() {
  return (
    <section className="min-h-screen px-4 sm:px-6 lg:px-8 py-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2.5 bg-[#f59e0b]/10 rounded-xl">
          <LayoutDashboard className="w-6 h-6 text-[#f59e0b]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Dispatch Command Center</h1>
          <p className="text-sm text-slate-400">Real-time fleet and booking management</p>
        </div>
      </div>

      {/* Metric Cards */}
      <MetricCards />

      {/* Bookings Table */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Live Bookings</h2>
          <span className="text-xs text-slate-400 bg-[#1e293b] px-3 py-1 rounded-full border border-[#334155]">
            Auto-refreshing
          </span>
        </div>
        <BookingsTable />
      </div>
    </section>
  );
}
