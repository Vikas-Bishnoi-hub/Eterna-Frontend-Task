'use client';

import React from 'react';
import { Provider as ReduxProvider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from '@/components/atoms/Tooltip';
import { store } from '@/store';
import { queryClient } from '@/lib/queryClient';

export function LayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </QueryClientProvider>
    </ReduxProvider>
  );
}
