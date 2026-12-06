import * as React from 'react';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------------------
// Base skeleton block
// ---------------------------------------------------------------------------
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-[#E5E7EB]', className)}
      {...props}
    />
  );
}

// ---------------------------------------------------------------------------
// SkeletonText — single line or multi-line text placeholder
// ---------------------------------------------------------------------------
interface SkeletonTextProps {
  lines?: number;
  className?: string;
  /** Width of last line (useful for paragraph endings), e.g. 'w-2/3' */
  lastLineWidth?: string;
}

function SkeletonText({ lines = 1, className, lastLineWidth = 'w-2/3' }: SkeletonTextProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            'h-4',
            i === lines - 1 && lines > 1 ? lastLineWidth : 'w-full',
          )}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// SkeletonCard — card-shaped skeleton
// ---------------------------------------------------------------------------
interface SkeletonCardProps {
  className?: string;
  /** Show a top icon area (e.g. for StatCard) */
  showIcon?: boolean;
  /** Number of text lines in the body */
  lines?: number;
}

function SkeletonCard({ className, showIcon = false, lines = 2 }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        'bg-white border border-[#E5E7EB] rounded-[12px] p-6 shadow-sm flex flex-col gap-4',
        className,
      )}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3">
        <Skeleton className="h-4 w-1/3" />
        {showIcon && <Skeleton className="h-10 w-10 rounded-[8px]" />}
      </div>

      {/* Value */}
      <Skeleton className="h-7 w-1/2" />

      {/* Body lines */}
      {lines > 0 && <SkeletonText lines={lines} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// SkeletonTable — table rows placeholder
// ---------------------------------------------------------------------------
interface SkeletonTableProps {
  rows?: number;
  columns?: number;
  className?: string;
  /** Show a header row skeleton */
  showHeader?: boolean;
}

function SkeletonTable({
  rows = 5,
  columns = 5,
  className,
  showHeader = true,
}: SkeletonTableProps) {
  return (
    <div className={cn('w-full overflow-hidden rounded-[12px] border border-[#E5E7EB] bg-white shadow-sm', className)}>
      {/* Header */}
      {showHeader && (
        <div className="flex items-center gap-4 bg-[#F7F8FA] px-4 border-b border-[#E5E7EB]" style={{ height: 48 }}>
          {Array.from({ length: columns }).map((_, i) => (
            <Skeleton
              key={i}
              className={cn('h-3', i === 0 ? 'w-1/4' : 'flex-1')}
            />
          ))}
        </div>
      )}

      {/* Body rows */}
      <div className="divide-y divide-[#E5E7EB]">
        {Array.from({ length: rows }).map((_, rowIdx) => (
          <div
            key={rowIdx}
            className="flex items-center gap-4 px-4"
            style={{ height: 64 }}
          >
            {Array.from({ length: columns }).map((_, colIdx) => (
              <Skeleton
                key={colIdx}
                className={cn(
                  'h-3',
                  colIdx === 0 ? 'w-1/4' : colIdx === columns - 1 ? 'w-16' : 'flex-1',
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// SkeletonList — list items with avatar + text
// ---------------------------------------------------------------------------
interface SkeletonListProps {
  items?: number;
  className?: string;
}

function SkeletonList({ items = 4, className }: SkeletonListProps) {
  return (
    <div className={cn('flex flex-col divide-y divide-[#E5E7EB]', className)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 py-4">
          <Skeleton className="h-10 w-10 rounded-full shrink-0" />
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-3.5 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-3.5 w-16" />
        </div>
      ))}
    </div>
  );
}

export { Skeleton, SkeletonText, SkeletonCard, SkeletonTable, SkeletonList };
