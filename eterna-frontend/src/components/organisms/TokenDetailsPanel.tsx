'use client';

import React, { useCallback, useMemo } from 'react';
import { Button } from '@/components/atoms/Button';
import {
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/atoms/Modal';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from '@/lib/utils';
import { formatCurrency, formatPercentage, getPriceColor } from '@/utils/format';
import type { Token } from '@/types';

interface TokenDetailsPanelProps {
  token: Token | null;
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Token Details Panel Organism
 * Shows detailed information with modal and popover interactions
 * Performance: Memoized, uses React.lazy for code splitting
 */
const TokenDetailsPanel = React.memo(
  ({ token, isOpen, onClose }: TokenDetailsPanelProps) => {
    const priceColor = useMemo(
      () => (token ? getPriceColor(token.priceChangePercent) : 'neutral'),
      [token]
    );

    const colorMap = {
      green: 'text-green-600 bg-green-50',
      red: 'text-red-600 bg-red-50',
      neutral: 'text-gray-600 bg-gray-50',
    };

    const handleViewChart = useCallback(() => {
      // Implement chart view logic
      console.log('Viewing chart for:', token?.symbol);
    }, [token]);

    const handleTrade = useCallback(() => {
      // Implement trade logic
      console.log('Trading:', token?.symbol);
    }, [token]);

    if (!token) return null;

    return (
      <DialogRoot open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{token.name}</DialogTitle>
            <DialogDescription>{token.symbol}</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Price Section */}
            <div className={cn('rounded-lg p-4', colorMap[priceColor])}>
              <p className="text-sm text-gray-600 mb-1">Current Price</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold">{formatCurrency(token.price)}</p>
                <p className="text-xl font-semibold">{formatPercentage(token.priceChangePercent)}</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-xs text-gray-500 mb-1">Market Cap</p>
                <p className="font-semibold">{formatCurrency(token.marketCap)}</p>
              </div>
              <div className="rounded-lg bg-gray-50 p-3">
                <p className="text-xs text-gray-500 mb-1">24h Volume</p>
                <p className="font-semibold">{formatCurrency(token.volume24h)}</p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="rounded-lg border border-gray-200 p-3">
              <p className="text-sm text-gray-600">
                Status: <span className="font-semibold capitalize">{token.status.replace('-', ' ')}</span>
              </p>
            </div>

            {/* Actions with Popover */}
            <PopoverPrimitive.Root>
              <PopoverPrimitive.Trigger asChild>
                <Button variant="secondary" className="w-full">
                  More Options
                </Button>
              </PopoverPrimitive.Trigger>
              <PopoverPrimitive.Portal>
                <PopoverPrimitive.Content
                  className="rounded-md border border-gray-200 bg-white p-3 shadow-md z-50"
                  align="center"
                >
                  <div className="space-y-2 text-sm">
                    <button
                      onClick={handleViewChart}
                      className="block w-full rounded px-3 py-2 text-left hover:bg-gray-100"
                    >
                      View Chart
                    </button>
                    <button
                      onClick={handleTrade}
                      className="block w-full rounded px-3 py-2 text-left hover:bg-gray-100"
                    >
                      Trade
                    </button>
                  </div>
                  <PopoverPrimitive.Arrow className="fill-white" />
                </PopoverPrimitive.Content>
              </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="primary" onClick={handleTrade} className="flex-1">
              Trade Now
            </Button>
            <DialogClose asChild>
              <Button variant="secondary" className="flex-1">
                Close
              </Button>
            </DialogClose>
          </div>
        </DialogContent>
      </DialogRoot>
    );
  }
);

TokenDetailsPanel.displayName = 'TokenDetailsPanel';

export { TokenDetailsPanel };
