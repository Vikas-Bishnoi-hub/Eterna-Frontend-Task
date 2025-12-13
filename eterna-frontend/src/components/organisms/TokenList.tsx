'use client';

import React, { useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { Button } from '@/components/atoms/Button';
import { TokenCard } from '@/components/molecules/TokenCard';
import { Skeleton } from '@/components/atoms/Skeleton';
import { Tooltip } from '@/components/atoms/Tooltip';
import { useFetchTokens } from '@/services/queries';
import { useTokens } from '@/hooks/useTokens';
import { wsService } from '@/services/websocket';
import { setTokens, setSelectedToken, updateTokenPrice } from '@/store/tokenSlice';
import { cn } from '@/lib/utils';
import type { Token } from '@/types';

interface TokenListProps extends React.HTMLAttributes<HTMLDivElement> {
  onTokenSelect?: (token: Token) => void;
  statusFilter?: Token['status'][];
}

/**
 * Token List Organism Component
 * Combines multiple molecules and handles complex state
 * Performance: Memoized, connects to WebSocket for real-time updates
 */
const TokenList = React.memo(
  ({ onTokenSelect, statusFilter, className, ...props }: TokenListProps) => {
    const dispatch = useDispatch();
    const { filteredTokens, selectedTokenId } = useTokens();
    const { data: tokens, isLoading, isError } = useFetchTokens();

    // Set tokens on load
    useEffect(() => {
      if (tokens) {
        dispatch(setTokens(tokens));
      }
    }, [tokens, dispatch]);

    // Connect to WebSocket for price updates
    useEffect(() => {
      if (tokens && tokens.length > 0) {
        const tokenIds = tokens.map((t) => t.id);
        wsService.connect(tokenIds);

        const unsubscribe = wsService.subscribe((update) => {
          dispatch(
            updateTokenPrice({
              tokenId: update.tokenId,
              price: update.price,
              changePercent: update.changePercent,
            })
          );
        });

        return () => {
          unsubscribe();
          wsService.disconnect();
        };
      }
    }, [tokens, dispatch]);

    const handleTokenSelect = useCallback(
      (token: Token) => {
        dispatch(setSelectedToken(token.id));
        onTokenSelect?.(token);
      },
      [dispatch, onTokenSelect]
    );

    const displayTokens =
      statusFilter && statusFilter.length > 0
        ? filteredTokens.filter((t) => statusFilter.includes(t.status))
        : filteredTokens;

    if (isError) {
      return (
        <div className={cn('rounded-lg border border-red-200 bg-red-50 p-4', className)}>
          <p className="text-red-800">Failed to load tokens. Please try again.</p>
          <Button variant="primary" size="sm" className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      );
    }

    return (
      <div className={cn('space-y-4', className)} {...props}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Tokens</h2>
            <p className="text-sm text-gray-500">
              {displayTokens.length} token{displayTokens.length !== 1 ? 's' : ''}
            </p>
          </div>
          <Tooltip content="Tokens are updated in real-time">
            <span className="flex items-center gap-2 text-sm text-green-600">
              <span className="h-2 w-2 rounded-full bg-green-600 animate-pulse" />
              Live
            </span>
          </Tooltip>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} height={150} className="rounded-lg" />
            ))}
          </div>
        ) : displayTokens.length === 0 ? (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center">
            <p className="text-gray-600">No tokens found</p>
          </div>
        ) : (
          /* Token Grid */
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {displayTokens.map((token) => (
              <TokenCard
                key={token.id}
                token={token}
                onSelect={handleTokenSelect}
                isSelected={selectedTokenId === token.id}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

TokenList.displayName = 'TokenList';

export { TokenList };
