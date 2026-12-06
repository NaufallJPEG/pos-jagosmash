'use client';

import { useState } from 'react';
import { Bell, Search, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

interface HeaderProps {
  title: string;
}

export default function Header({ title }: HeaderProps) {
  const [searchValue, setSearchValue] = useState('');

  return (
    <header className="h-[72px] bg-white border-b border-[#E5E7EB] flex items-center px-8 gap-6 shrink-0 z-20">
      {/* Left: Page Title */}
      <div className="flex-1 min-w-0">
        <h1 className="text-[#111827] font-semibold text-lg truncate">{title}</h1>
      </div>

      {/* Right: Search + Notif + Avatar */}
      <div className="flex items-center gap-3 shrink-0">
        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]"
          />
          <input
            type="text"
            placeholder="Cari..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-10 w-[280px] pl-9 pr-4 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] text-sm text-[#111827] placeholder:text-[#9CA3AF] outline-none focus:ring-2 focus:ring-[#111111]/10 focus:border-[#111111] transition"
          />
        </div>

        {/* Notification Bell */}
        <button className="relative h-10 w-10 flex items-center justify-center rounded-lg hover:bg-[#F7F8FA] transition-colors">
          <Bell size={20} className="text-[#6B7280]" />
          {/* Badge */}
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#DC2626]" />
        </button>

        {/* User Avatar Dropdown */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="flex items-center gap-2 h-10 px-2 rounded-lg hover:bg-[#F7F8FA] transition-colors outline-none">
              {/* Avatar */}
              <div className="h-8 w-8 rounded-full bg-[#111111] flex items-center justify-center text-white text-sm font-semibold shrink-0">
                A
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-[#111827] text-sm font-medium leading-none">Admin</p>
                <p className="text-[#6B7280] text-xs mt-0.5">admin@jagosmash.com</p>
              </div>
              <ChevronDown size={14} className="text-[#6B7280] ml-1" />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              align="end"
              sideOffset={8}
              className="min-w-[180px] bg-white rounded-xl border border-[#E5E7EB] shadow-lg py-1.5 z-50 animate-in fade-in-0 zoom-in-95 duration-100"
            >
              <DropdownMenu.Item className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#111827] cursor-pointer hover:bg-[#F7F8FA] rounded-lg mx-1 outline-none">
                <User size={15} className="text-[#6B7280]" />
                Profil
              </DropdownMenu.Item>
              <DropdownMenu.Item className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#111827] cursor-pointer hover:bg-[#F7F8FA] rounded-lg mx-1 outline-none">
                <Settings size={15} className="text-[#6B7280]" />
                Pengaturan
              </DropdownMenu.Item>

              <DropdownMenu.Separator className="my-1.5 h-px bg-[#E5E7EB]" />

              <DropdownMenu.Item className="flex items-center gap-2.5 px-3 py-2 text-sm text-[#DC2626] cursor-pointer hover:bg-[#FEF2F2] rounded-lg mx-1 outline-none">
                <LogOut size={15} className="text-[#DC2626]" />
                Keluar
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}
