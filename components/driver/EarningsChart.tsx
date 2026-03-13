import { mockDriverDailyEarnings } from '@/lib/mock-data';
import { formatCurrency } from '@/lib/utils';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function EarningsChart() {
  const maxValue = Math.max(...mockDriverDailyEarnings);
  const totalEarnings = mockDriverDailyEarnings.reduce((sum, val) => sum + val, 0);

  const chartWidth = 300;
  const chartHeight = 120;
  const offsetX = 44;
  const offsetY = 10;
  const slotWidth = chartWidth / mockDriverDailyEarnings.length;
  const barWidth = slotWidth * 0.65;

  const gridValues = [0, 0.25, 0.5, 0.75, 1].map((pct) => Math.round(maxValue * pct));

  return (
    <div className="bg-[#0f172a] border border-[#1e293b] rounded-2xl p-6">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-white">Weekly Earnings</h3>
        <span className="text-[#f59e0b] font-bold text-sm">{formatCurrency(totalEarnings)}</span>
      </div>
      <p className="text-xs text-slate-500 mb-4">Last 7 days</p>

      <svg
        width="100%"
        viewBox={`0 0 ${chartWidth + offsetX + 10} ${chartHeight + offsetY + 30}`}
        aria-label="Weekly earnings bar chart"
      >
        {/* Y-axis gridlines and labels */}
        {gridValues.map((val, index) => {
          const yPos = offsetY + chartHeight - (val / maxValue) * chartHeight;
          const label = val >= 1000 ? `₦${(val / 1000).toFixed(0)}k` : `₦${val}`;
          return (
            <g key={index}>
              <line
                x1={offsetX}
                x2={chartWidth + offsetX}
                y1={yPos}
                y2={yPos}
                stroke="#1e293b"
                strokeWidth={1}
              />
              <text
                x={offsetX - 4}
                y={yPos + 4}
                textAnchor="end"
                fontSize={9}
                fill="#475569"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Bars */}
        {mockDriverDailyEarnings.map((value, index) => {
          const barHeight = (value / maxValue) * chartHeight;
          const x = offsetX + index * slotWidth + (slotWidth - barWidth) / 2;
          const y = offsetY + chartHeight - barHeight;
          const isToday = index === mockDriverDailyEarnings.length - 1;
          return (
            <rect
              key={index}
              x={x}
              y={y}
              width={barWidth}
              height={barHeight}
              fill={isToday ? '#fbbf24' : '#f59e0b'}
              rx={3}
              opacity={isToday ? 1 : 0.75}
            />
          );
        })}

        {/* X-axis day labels */}
        {DAY_LABELS.map((day, index) => {
          const x = offsetX + index * slotWidth + slotWidth / 2;
          const isToday = index === DAY_LABELS.length - 1;
          return (
            <text
              key={day}
              x={x}
              y={offsetY + chartHeight + 18}
              textAnchor="middle"
              fontSize={10}
              fill={isToday ? '#f59e0b' : '#64748b'}
              fontWeight={isToday ? '600' : '400'}
            >
              {day}
            </text>
          );
        })}
      </svg>

      <p className="text-xs text-slate-500 text-right">Today highlighted in gold</p>
    </div>
  );
}
