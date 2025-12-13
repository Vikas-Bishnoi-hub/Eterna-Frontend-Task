import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '@/store';
import { useMemoizedCallback } from './usePerformance';

/**
 * Custom hook for Redux token operations
 * Provides memoized selectors and actions
 */
export const useTokens = () => {
  const dispatch = useDispatch<AppDispatch>();
  const tokens = useSelector((state: RootState) => state.tokens.tokens);
  const filteredTokens = useSelector((state: RootState) => state.tokens.filteredTokens);
  const isLoading = useSelector((state: RootState) => state.tokens.isLoading);
  const error = useSelector((state: RootState) => state.tokens.error);
  const selectedTokenId = useSelector((state: RootState) => state.tokens.selectedTokenId);

  return {
    tokens,
    filteredTokens,
    isLoading,
    error,
    selectedTokenId,
    dispatch,
  };
};

/**
 * Custom hook for token filtering and sorting
 * Memoized to prevent unnecessary recalculations
 */
export const useTokenFiltering = () => {
  const { tokens } = useTokens();

  const filterTokens = useMemoizedCallback(
    (
      tokenList: typeof tokens,
      searchQuery: string = '',
      statuses?: string[]
    ) => {
      return tokenList.filter((token) => {
        const matchesSearch =
          token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          token.name.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = !statuses || statuses.length === 0 || statuses.includes(token.status);

        return matchesSearch && matchesStatus;
      });
    },
    []
  );

  const sortTokens = useMemoizedCallback(
    (tokenList: typeof tokens, key: keyof typeof tokens[0], direction: 'asc' | 'desc') => {
      return [...tokenList].sort((a, b) => {
        const aVal = a[key];
        const bVal = b[key];

        if (typeof aVal === 'number' && typeof bVal === 'number') {
          return direction === 'asc' ? aVal - bVal : bVal - aVal;
        }

        if (typeof aVal === 'string' && typeof bVal === 'string') {
          return direction === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
        }

        return 0;
      });
    },
    []
  );

  return { filterTokens, sortTokens };
};
