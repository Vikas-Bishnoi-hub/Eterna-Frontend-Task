/**
 * React Query configuration and hooks for data fetching
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { Token } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

/**
 * Fetch all tokens
 */
const fetchTokens = async (): Promise<Token[]> => {
  // Mock data for development
  return [
    {
      id: '1',
      symbol: 'ETH',
      name: 'Ethereum',
      price: 2500,
      priceChangePercent: 5.2,
      volume24h: 2000000,
      marketCap: 300000000000,
      status: 'new-pair',
      lastUpdate: Date.now(),
    },
    {
      id: '2',
      symbol: 'SOL',
      name: 'Solana',
      price: 180,
      priceChangePercent: -2.3,
      volume24h: 1500000,
      marketCap: 60000000000,
      status: 'final-stretch',
      lastUpdate: Date.now(),
    },
    {
      id: '3',
      symbol: 'BTC',
      name: 'Bitcoin',
      price: 95000,
      priceChangePercent: 8.5,
      volume24h: 5000000,
      marketCap: 1900000000000,
      status: 'migrated',
      lastUpdate: Date.now(),
    },
    {
      id: '4',
      symbol: 'ARB',
      name: 'Arbitrum',
      price: 0.95,
      priceChangePercent: 1.2,
      volume24h: 800000,
      marketCap: 3000000000,
      status: 'new-pair',
      lastUpdate: Date.now(),
    },
  ];
};

/**
 * Fetch single token by ID
 */
const fetchTokenById = async (id: string): Promise<Token | null> => {
  const tokens = await fetchTokens();
  return tokens.find((t) => t.id === id) || null;
};

/**
 * Hook for fetching all tokens
 */
export const useFetchTokens = () => {
  return useQuery({
    queryKey: ['tokens'],
    queryFn: fetchTokens,
    staleTime: 30000, // 30 seconds
    gcTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    refetchInterval: 60000, // 1 minute
  });
};

/**
 * Hook for fetching single token
 */
export const useFetchToken = (id: string | null) => {
  return useQuery({
    queryKey: ['token', id],
    queryFn: () => (id ? fetchTokenById(id) : null),
    enabled: !!id,
    staleTime: 30000,
  });
};

/**
 * Hook for updating token (mutation example)
 */
export const useUpdateToken = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (token: Token) => {
      // API call would go here
      return token;
    },
    onSuccess: () => {
      // Invalidate token queries to trigger refetch
      queryClient.invalidateQueries({ queryKey: ['tokens'] });
    },
  });
};
