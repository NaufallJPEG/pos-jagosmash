'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingCart,
  Receipt,
  Package,
  Boxes,
  Zap,
  Users,
  Truck,
  ShoppingBag,
  BarChart3,
  Settings,
  LogOut,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

interface NavSection {
  section: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    section: 'Sales',
    items: [
      { label: 'POS', href: '/pos', icon: ShoppingCart },
      { label: 'Transaksi', href: '/transactions', icon: Receipt },
    ],
  },
  {
    section: 'Katalog',
    items: [
      { label: 'Produk', href: '/products', icon: Package },
      { label: 'Inventori', href: '/inventory', icon: Boxes },
    ],
  },
  {
    section: 'Layanan',
    items: [
      { label: 'Stringing', href: '/stringing', icon: Zap },
    ],
  },
  {
    section: 'Manajemen',
    items: [
      { label: 'Pelanggan', href: '/customers', icon: Users },
      { label: 'Supplier', href: '/suppliers', icon: Truck },
      { label: 'Pembelian', href: '/purchases', icon: ShoppingBag },
      { label: 'Laporan', href: '/reports', icon: BarChart3 },
    ],
  },
];

const bottomItems: NavItem[] = [
  { label: 'Pengaturan', href: '/settings', icon: Settings },
];

function NavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-150 ${
        isActive
          ? 'bg-white/10 text-white'
          : 'text-[#9CA3AF] hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon
        size={18}
        className={isActive ? 'text-white' : 'text-[#9CA3AF]'}
        strokeWidth={isActive ? 2.5 : 2}
      />
      <span>{item.label}</span>
    </Link>
  );
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-[240px] bg-[#111111] flex flex-col z-30">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 h-[72px] border-b border-white/10 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-[#A3E635] flex items-center justify-center shrink-0">
          <Zap size={14} className="text-[#111111]" strokeWidth={3} />
        </div>
        <span className="text-white font-bold text-sm tracking-wide leading-tight">
          JAGOSMASH<br />
          <span className="font-normal text-[#9CA3AF] text-xs tracking-widest">SPORT</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navSections.map((section) => (
          <div key={section.section}>
            <p className="text-[#6B7280] text-xs uppercase tracking-widest mb-1 px-3 font-medium">
              {section.section}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    item={item}
                    isActive={
                      item.href === '/dashboard'
                        ? pathname === '/dashboard'
                        : pathname.startsWith(item.href)
                    }
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom: Settings & Logout */}
      <div className="px-3 py-4 border-t border-white/10 space-y-0.5 shrink-0">
        {bottomItems.map((item) => (
          <NavLink
            key={item.href}
            item={item}
            isActive={pathname.startsWith(item.href)}
          />
        ))}
        <button
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[#9CA3AF] hover:bg-white/5 hover:text-white transition-colors duration-150"
          onClick={() => {
            // TODO: implement logout
          }}
        >
          <LogOut size={18} strokeWidth={2} />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
}
