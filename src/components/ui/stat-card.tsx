import * as React from 'react';
import { TrendingUp, TrendingDown, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  icon?: LucideIcon;
  description?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeType = 'neutral',
  icon: Icon,
  description,
  className,
}: StatCardProps) {
  const isUp = changeType === 'up';
  const isDown = changeType === 'down';

  return (
    <div
      className={cn(
        'bg-white border border-[#E5E7EB] rounded-[12px] p-6 shadow-sm flex flex-col gap-4',
        className,
      )}
    >
      {/* Top row: title + icon */}
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-[#6B7280] leading-tight">{title}</p>
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#F7F8FA] text-[#6B7280]">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {/* Value */}
      <div className="flex flex-col gap-1">
        <p className="text-2xl font-semibold text-[#111827] tabular-nums leading-tight">
          {value}
        </p>

        {/* Change badge */}
        {change && (
          <div className="flex items-center gap-1">
            {isUp && <TrendingUp className="h-3.5 w-3.5 text-[#16A34A]" />}
            {isDown && <TrendingDown className="h-3.5 w-3.5 text-[#DC2626]" />}
            <span
              className={cn(
                'text-xs font-medium',
                isUp && 'text-[#16A34A]',
                isDown && 'text-[#DC2626]',
                !isUp && !isDown && 'text-[#6B7280]',
              )}
            >
              {change}
            </span>
            {description && (
              <span className="text-xs text-[#6B7280]">{description}</span>
            )}
          </div>
        )}

        {/* Description without change */}
        {!change && description && (
          <p className="text-xs text-[#6B7280]">{description}</p>
        )}
      </div>
    </div>
  );
}
