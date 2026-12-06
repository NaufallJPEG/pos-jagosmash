import { formatCurrency } from '@/lib/utils';

interface Product {
  rank: number;
  name: string;
  sku: string;
  category: string;
  sold: number;
  revenue: number;
}

const products: Product[] = [
  {
    rank: 1,
    name: 'Yonex Astrox 100 ZZ',
    sku: 'RAK-00001',
    category: 'Raket',
    sold: 18,
    revenue: 53982000,
  },
  {
    rank: 2,
    name: 'Yonex BG80',
    sku: 'SEN-00012',
    category: 'Senar',
    sold: 42,
    revenue: 5040000,
  },
  {
    rank: 3,
    name: 'Aerosensa 50',
    sku: 'SHU-00003',
    category: 'Shuttlecock',
    sold: 35,
    revenue: 8750000,
  },
  {
    rank: 4,
    name: 'Yonex Power Cushion 65Z',
    sku: 'SEP-00007',
    category: 'Sepatu',
    sold: 12,
    revenue: 12600000,
  },
];

const rankColors = [
  'bg-[#111111] text-white',
  'bg-[#374151] text-white',
  'bg-[#6B7280] text-white',
  'bg-[#F3F4F6] text-[#6B7280]',
];

export default function TopProducts() {
  return (
    <div className="bg-white border border-[#E5E7EB] rounded-[12px] p-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-base font-semibold text-[#111827]">Produk Terlaris</h2>
        <span className="text-xs text-[#6B7280]">Hari ini</span>
      </div>

      {/* Table */}
      <div className="w-full">
        {/* Table Head */}
        <div
          className="grid text-xs font-medium text-[#6B7280] border-b border-[#F3F4F6] pb-3 mb-1"
          style={{ gridTemplateColumns: '2fr 1fr 72px 120px' }}
        >
          <span>Produk</span>
          <span>Kategori</span>
          <span className="text-right">Terjual</span>
          <span className="text-right">Pendapatan</span>
        </div>

        {/* Table Rows */}
        {products.map((product) => (
          <div
            key={product.rank}
            className="grid items-center border-b border-[#F9FAFB] last:border-0"
            style={{
              gridTemplateColumns: '2fr 1fr 72px 120px',
              minHeight: '64px',
              paddingTop: '12px',
              paddingBottom: '12px',
            }}
          >
            {/* Product */}
            <div className="flex items-center gap-3 min-w-0">
              {/* Rank circle */}
              <span
                className={[
                  'flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold',
                  rankColors[product.rank - 1] ?? 'bg-[#F3F4F6] text-[#6B7280]',
                ].join(' ')}
              >
                {product.rank}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#111827] truncate">{product.name}</p>
                <p className="text-xs text-[#6B7280] mt-0.5">{product.sku}</p>
              </div>
            </div>

            {/* Category */}
            <span className="text-sm text-[#6B7280]">{product.category}</span>

            {/* Sold */}
            <span className="text-sm font-medium text-[#111827] text-right tabular-nums">
              {product.sold}
            </span>

            {/* Revenue */}
            <span className="text-sm font-semibold text-[#111827] text-right tabular-nums">
              {formatCurrency(product.revenue)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
