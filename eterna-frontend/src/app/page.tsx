'use client';

import { useState } from 'react';
import { TokenList } from '@/components/organisms/TokenList';
import { TokenDetailsPanel } from '@/components/organisms/TokenDetailsPanel';
import { Button } from '@/components/atoms/Button';
import type { Token } from '@/types';

/**
 * Home Page - Token Trading Dashboard
 * Demonstrates all architectural patterns and components
 */
export default function Home() {
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [isDetailsPanelOpen, setIsDetailsPanelOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<Token['status'][] | undefined>(undefined);

  const handleTokenSelect = (token: Token) => {
    setSelectedToken(token);
    setIsDetailsPanelOpen(true);
  };

  const handleFilterChange = (status: Token['status']) => {
    setStatusFilter((prev) => {
      if (!prev) return [status];
      if (prev.includes(status)) {
        return prev.filter((s) => s !== status);
      }
      return [...prev, status];
    });
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 bg-black">Eterna</h1>
              <p className="text-sm text-gray-600">Token Trading Dashboard</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-gray-600">Connected</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Filter Section */}
        <div className="mb-8 flex flex-wrap gap-2">
          <span className="text-sm font-medium text-gray-700">Filter by status:</span>
          <Button
            variant={statusFilter?.includes('new-pair') ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleFilterChange('new-pair')}
          >
            New Pair
          </Button>
          <Button
            variant={statusFilter?.includes('final-stretch') ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleFilterChange('final-stretch')}
          >
            Final Stretch
          </Button>
          <Button
            variant={statusFilter?.includes('migrated') ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => handleFilterChange('migrated')}
          >
            Migrated
          </Button>
          {statusFilter && statusFilter.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setStatusFilter(undefined)}
            >
              Clear Filters
            </Button>
          )}
        </div>

        {/* Token List */}
        <TokenList
          statusFilter={statusFilter}
          onTokenSelect={handleTokenSelect}
          className="mb-8"
        />
      </div>

      {/* Token Details Modal */}
      <TokenDetailsPanel
        token={selectedToken}
        isOpen={isDetailsPanelOpen}
        onClose={() => setIsDetailsPanelOpen(false)}
      />
    </main>
  );
}
