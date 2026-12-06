import type { Metadata } from 'next';
import { Banknote, Receipt, ShoppingBag, Users } from 'lucide-react';

import LowStock from '@/components/dashboard/low-stock';
import SalesChart from '@/components/dashboard/sales-chart';
import TopProducts from '@/components/dashboard/top-products';
import DashboardLayout from '@/components/layout/dashboard-layout';
import { StatCard } from '@/components/ui/stat-card';
import { formatCurrency, formatNumber } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Dashboard',
};

const stats = [
  {
    title: 'Pendapatan Hari Ini',
    value: formatCurrency(8_450_000),
    change: '+12,5%',
    changeType: 'up' as const,
    description: 'dibanding kemarin',
    icon: Banknote,
  },
  {
    title: 'Transaksi Hari Ini',
    value: formatNumber(38),
    change: '+8,6%',
    changeType: 'up' as const,
    description: 'dibanding kemarin',
    icon: Receipt,
  },
  {
    title: 'Produk Terjual',
    value: formatNumber(126),
    change: '+4,2%',
    changeType: 'up' as const,
    description: 'unit hari ini',
    icon: ShoppingBag,
  },
  {
    title: 'Pelanggan Baru',
    value: formatNumber(7),
    change: '-2,1%',
    changeType: 'down' as const,
    description: 'dibanding kemarin',
    icon: Users,
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="flex flex-col gap-6">
        <div>
          <h2 className="text-lg font-semibold text-[#111827]">Ringkasan Toko</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Pantau performa penjualan, produk terlaris, dan stok dalam satu tampilan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ icon, ...stat }) => (
            <StatCard key={stat.title} icon={icon} {...stat} />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <SalesChart />
          </div>
          <LowStock />
        </div>

        <TopProducts />
      </div>
    </DashboardLayout>
  );
}
