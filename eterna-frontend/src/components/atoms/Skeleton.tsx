import React from 'react';
import { cn } from '@/lib/utils';
import type { SkeletonProps } from '@/types';

/**
 * Skeleton Component for Loading States
 * Provides smooth shimmer animation for better UX
 * Performance: CSS animations, no JavaScript overhead
 */
const Skeleton = React.memo(
  ({
    width = '100%',
    height = '20px',
    className,
    count = 1,
  }: SkeletonProps) => {
    const skeletons = Array.from({ length: count });

    return (
      <div className="space-y-2">
        {skeletons.map((_, i) => (
          <div
            key={i}
            className={cn(
              'animate-shimmer rounded-md bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]',
              className
            )}
            style={{
              width: typeof width === 'number' ? `${width}px` : width,
              height: typeof height === 'number' ? `${height}px` : height,
            }}
          />
        ))}
      </div>
    );
  }
);

Skeleton.displayName = 'Skeleton';

export { Skeleton };
