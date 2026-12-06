'use client';

import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'outline';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[#111111] text-white border-transparent',
  success: 'bg-[#DCFCE7] text-[#16A34A] border-transparent',
  warning: 'bg-[#FEF3C7] text-[#D97706] border-transparent',
  danger: 'bg-[#FEE2E2] text-[#DC2626] border-transparent',
  outline: 'bg-transparent text-[#374151] border-[#E5E7EB]',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border',
        variantClasses[variant],
        className,
      )}
      style={{ fontSize: '12px', fontWeight: 500, padding: '4px 8px', borderRadius: '999px' }}
    >
      {children}
    </span>
  );
}
