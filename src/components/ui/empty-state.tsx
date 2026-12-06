import * as React from 'react';
import Link from 'next/link';
import { type LucideIcon, Inbox } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface EmptyStateAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  action?: EmptyStateAction;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4 py-16 px-6 text-center',
        className,
      )}
    >
      {/* Icon container */}
      <div className="flex h-16 w-16 items-center justify-center rounded-[12px] bg-[#F7F8FA] border border-[#E5E7EB]">
        <Icon className="h-8 w-8 text-[#9CA3AF]" />
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1.5 max-w-xs">
        <h3 className="text-base font-semibold text-[#111827]">{title}</h3>
        {description && (
          <p className="text-sm text-[#6B7280] leading-relaxed">{description}</p>
        )}
      </div>

      {/* CTA */}
      {action && (
        <>
          {action.href ? (
            <Link href={action.href}>
              <Button variant="primary" size="default">
                {action.label}
              </Button>
            </Link>
          ) : (
            <Button variant="primary" size="default" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
