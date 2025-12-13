import React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/atoms/Badge';
import { Tooltip } from '@/components/atoms/Tooltip';
import { formatCurrency, formatPercentage, getPriceColor } from '@/utils/format';
import type { Token } from '@/types';

interface TokenCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  token: Token;
  onSelect?: (token: Token) => void;
  isSelected?: boolean;
}

/**
 * Token Card Molecule Component
 * Combines atoms: Badge, Tooltip, and styling
 * Performance: Memoized to prevent re-renders on parent updates
 */
const TokenCard = React.memo(
  ({ token, onSelect, isSelected, className, ...props }: TokenCardProps) => {
    const priceColor = getPriceColor(token.priceChangePercent);
    const colorClasses = {
      green: 'text-green-600',
      red: 'text-red-600',
      neutral: 'text-gray-600',
    };

    const bgClasses = {
      green: 'bg-green-50',
      red: 'bg-red-50',
      neutral: 'bg-gray-50',
    };

    return (
      <div
        onClick={() => onSelect?.(token)}
        className={cn(
          'group rounded-lg border border-gray-200 p-4 transition-all duration-200 cursor-pointer hover:border-blue-400 hover:shadow-md',
          isSelected && 'border-blue-500 bg-blue-50 shadow-md',
          className
        )}
        {...props}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{token.symbol}</h3>
            <p className="text-sm text-gray-500">{token.name}</p>
          </div>
          <Badge variant={priceColor === 'green' ? 'success' : priceColor === 'red' ? 'danger' : 'secondary'}>
            {token.status}
          </Badge>
        </div>

        {/* Price Section */}
        <div className={cn('mb-3 p-2 rounded', bgClasses[priceColor])}>
          <Tooltip content="Click to view full details">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">Price</p>
                <p className="text-lg font-bold text-gray-900">{formatCurrency(token.price)}</p>
              </div>
              <div className={cn('text-right font-semibold', colorClasses[priceColor])}>
                {formatPercentage(token.priceChangePercent)}
              </div>
            </div>
          </Tooltip>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="px-2 py-1.5 bg-gray-50 rounded">
            <p className="text-gray-500">Volume 24h</p>
            <p className="font-semibold text-gray-900">{formatCurrency(token.volume24h)}</p>
          </div>
          <div className="px-2 py-1.5 bg-gray-50 rounded">
            <p className="text-gray-500">Market Cap</p>
            <p className="font-semibold text-gray-900">{formatCurrency(token.marketCap)}</p>
          </div>
        </div>
      </div>
    );
  }
);

TokenCard.displayName = 'TokenCard';

export { TokenCard };
