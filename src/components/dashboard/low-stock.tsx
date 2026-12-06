import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

interface StockItem {
  id: string;
  name: string;
  sku: string;
  current: number;
  minimum: number;
}

const lowStockItems: StockItem[] = [
  { id: '1', name: 'Yonex BG66 Ultimax', sku: 'SEN-00008', current: 4, minimum: 10 },
  { id: '2', name: 'Yonex BG80', sku: 'SEN-00012', current: 4, minimum: 10 },
  { id: '3', name: 'Li-Ning No. 1', sku: 'SHU-00015', current: 2, minimum: 5 },
];

function getStockStatus(current: number, minimum: number): 'critical' | 'low' {
  const ratio = current / minimum;
  return ratio <= 0.4 ? 'critical' : 'low';
}

export default function LowStock() {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-6 h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-5">
        <AlertTriangle className="h-4 w-4 text-[#F59E0B]" />
        <h2 className="text-base font-semibold text-[#111827]">Stok Menipis</h2>
        <span className="ml-auto flex items-center justify-center w-5 h-5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[11px] font-semibold">
          {lowStockItems.length}
        </span>
      </div>

      {/* List */}
      <div className="flex flex-col gap-1">
        {lowStockItems.map((item) => {
          const status = getStockStatus(item.current, item.minimum);
          const isCritical = status === 'critical';

          return (
            <div
              key={item.id}
              className="flex items-center gap-3 rounded-[8px] p-3 hover:bg-[#F9FAFB] transition-colors"
            >
              {/* Stock indicator bar */}
              <div className="flex-shrink-0 w-1 self-stretch rounded-full bg-[#F3F4F6] overflow-hidden">
                <div
                  className={['w-full rounded-full', isCritical ? 'bg-[#DC2626]' : 'bg-[#F59E0B]'].join(' ')}
                  style={{ height: `${(item.current / item.minimum) * 100}%` }}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#111827] truncate">{item.name}</p>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  Stok:{' '}
                  <span className={['font-semibold', isCritical ? 'text-[#DC2626]' : 'text-[#D97706]'].join(' ')}>
                    {item.current}
                  </span>{' '}
                  dari {item.minimum} minimum
                </p>
                <div className="mt-1.5">
                  {isCritical ? (
                    <Badge variant="danger">Kritis</Badge>
                  ) : (
                    <Badge variant="warning">Menipis</Badge>
                  )}
                </div>
              </div>

              {/* Restock button */}
              <Button variant="secondary" size="sm" className="flex-shrink-0 text-xs">
                Restock
              </Button>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-[#F3F4F6]">
        <button className="w-full text-xs text-[#6B7280] hover:text-[#111827] transition-colors text-center cursor-pointer">
          Lihat semua produk stok rendah →
        </button>
      </div>
    </div>
  );
}
