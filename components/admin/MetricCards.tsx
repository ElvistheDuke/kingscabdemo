import { Truck, Navigation, TrendingUp, ArrowUpRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import { formatCurrency } from '@/lib/utils';

interface MetricCardData {
  label: string;
  value: string;
  trend: string;
  icon: React.ReactNode;
  iconBg: string;
}

const metrics: MetricCardData[] = [
  {
    label: 'Total Fleet',
    value: '124',
    trend: '+3 this month',
    icon: <Truck className="w-6 h-6 text-[#f59e0b]" />,
    iconBg: 'bg-[#f59e0b]/10',
  },
  {
    label: 'Active Rides',
    value: '42',
    trend: '+8 vs. yesterday',
    icon: <Navigation className="w-6 h-6 text-blue-400" />,
    iconBg: 'bg-blue-500/10',
  },
  {
    label: 'Revenue Today',
    value: formatCurrency(5130000),
    trend: '+12% vs. yesterday',
    icon: <TrendingUp className="w-6 h-6 text-green-400" />,
    iconBg: 'bg-green-500/10',
  },
];

export default function MetricCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {metrics.map((metric) => (
        <Card key={metric.label} className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className={`p-2.5 rounded-xl ${metric.iconBg}`}>{metric.icon}</div>
            <ArrowUpRight className="w-4 h-4 text-green-400" />
          </div>
          <div>
            <p className="text-sm text-slate-400">{metric.label}</p>
            <p className="text-2xl font-bold text-white mt-1">{metric.value}</p>
            <p className="text-xs text-green-400 mt-1">{metric.trend}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
