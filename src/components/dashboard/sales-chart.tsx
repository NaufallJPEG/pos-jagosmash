'use client';

import * as React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

type FilterKey = 'today' | '7days' | '30days' | '12months';

const filters: { key: FilterKey; label: string }[] = [
  { key: 'today', label: 'Hari Ini' },
  { key: '7days', label: '7 Hari' },
  { key: '30days', label: '30 Hari' },
  { key: '12months', label: '12 Bulan' },
];

const dataMap: Record<FilterKey, { label: string; revenue: number; profit: number }[]> = {
  today: [
    { label: '08:00', revenue: 450000, profit: 112000 },
    { label: '10:00', revenue: 780000, profit: 195000 },
    { label: '12:00', revenue: 1200000, profit: 300000 },
    { label: '14:00', revenue: 950000, profit: 237000 },
    { label: '16:00', revenue: 670000, profit: 167000 },
    { label: '18:00', revenue: 500000, profit: 125000 },
    { label: '20:00', revenue: 300000, profit: 75000 },
  ],
  '7days': [
    { label: 'Sen', revenue: 3200000, profit: 820000 },
    { label: 'Sel', revenue: 4100000, profit: 1025000 },
    { label: 'Rab', revenue: 3750000, profit: 937000 },
    { label: 'Kam', revenue: 5200000, profit: 1300000 },
    { label: 'Jum', revenue: 4850000, profit: 1240000 },
    { label: 'Sab', revenue: 6100000, profit: 1525000 },
    { label: 'Min', revenue: 5450000, profit: 1362000 },
  ],
  '30days': [
    { label: 'Mg 1', revenue: 22000000, profit: 5500000 },
    { label: 'Mg 2', revenue: 28500000, profit: 7125000 },
    { label: 'Mg 3', revenue: 31000000, profit: 7750000 },
    { label: 'Mg 4', revenue: 26800000, profit: 6700000 },
  ],
  '12months': [
    { label: 'Jan', revenue: 85000000, profit: 21250000 },
    { label: 'Feb', revenue: 72000000, profit: 18000000 },
    { label: 'Mar', revenue: 91000000, profit: 22750000 },
    { label: 'Apr', revenue: 88000000, profit: 22000000 },
    { label: 'Mei', revenue: 95000000, profit: 23750000 },
    { label: 'Jun', revenue: 103000000, profit: 25750000 },
    { label: 'Jul', revenue: 112000000, profit: 28000000 },
    { label: 'Agu', revenue: 98000000, profit: 24500000 },
    { label: 'Sep', revenue: 120000000, profit: 30000000 },
    { label: 'Okt', revenue: 135000000, profit: 33750000 },
    { label: 'Nov', revenue: 0, profit: 0 },
    { label: 'Des', revenue: 0, profit: 0 },
  ],
};

function formatYAxis(value: number): string {
  if (value >= 1000000) return `${(value / 1000000).toFixed(0)}jt`;
  if (value >= 1000) return `${(value / 1000).toFixed(0)}rb`;
  return String(value);
}

function formatTooltipValue(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: { name: string; value: number; color: string }[];
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[8px] p-3 shadow-lg text-sm">
      <p className="font-medium text-[#111827] mb-1">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-[#6B7280]">{entry.name}:</span>
          <span className="font-medium text-[#111827]">{formatTooltipValue(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

export default function SalesChart() {
  const [activeFilter, setActiveFilter] = React.useState<FilterKey>('7days');
  const data = dataMap[activeFilter];

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-base font-semibold text-[#111827]">Ikhtisar Penjualan</h2>
        {/* Filter tabs */}
        <div className="flex items-center gap-1 bg-[#F7F8FA] rounded-[8px] p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={[
                'px-3 py-1.5 text-xs font-medium rounded-[6px] transition-colors cursor-pointer',
                activeFilter === f.key
                  ? 'bg-white text-[#111827] shadow-sm border border-[#E5E7EB]'
                  : 'text-[#6B7280] hover:text-[#111827]',
              ].join(' ')}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#111111" stopOpacity={0.12} />
              <stop offset="95%" stopColor="#111111" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A3E635" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#A3E635" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={false}
            tickLine={false}
            dy={8}
          />
          <YAxis
            tickFormatter={formatYAxis}
            tick={{ fontSize: 12, fill: '#6B7280' }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px', paddingTop: '16px', color: '#6B7280' }}
          />
          <Area
            type="monotone"
            dataKey="revenue"
            name="Pendapatan"
            stroke="#111111"
            strokeWidth={2}
            fill="url(#colorRevenue)"
            dot={false}
            activeDot={{ r: 4, fill: '#111111' }}
          />
          <Area
            type="monotone"
            dataKey="profit"
            name="Profit"
            stroke="#A3E635"
            strokeWidth={2}
            fill="url(#colorProfit)"
            dot={false}
            activeDot={{ r: 4, fill: '#A3E635' }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
