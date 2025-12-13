import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Token, TokenFilter, SortConfig } from '@/types';

interface TokenState {
  tokens: Token[];
  filteredTokens: Token[];
  filter: TokenFilter;
  isLoading: boolean;
  error: string | null;
  selectedTokenId: string | null;
}

const initialState: TokenState = {
  tokens: [],
  filteredTokens: [],
  filter: {
    status: undefined,
    searchQuery: '',
  },
  isLoading: false,
  error: null,
  selectedTokenId: null,
};

const tokenSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
      state.filteredTokens = action.payload;
    },
    updateToken: (state, action: PayloadAction<Token>) => {
      const index = state.tokens.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) {
        state.tokens[index] = action.payload;
      }
    },
    updateTokenPrice: (
      state,
      action: PayloadAction<{ tokenId: string; price: number; changePercent: number }>
    ) => {
      const token = state.tokens.find((t) => t.id === action.payload.tokenId);
      if (token) {
        token.price = action.payload.price;
        token.priceChangePercent = action.payload.changePercent;
        token.lastUpdate = Date.now();
      }
    },
    setFilter: (state, action: PayloadAction<TokenFilter>) => {
      state.filter = action.payload;
    },
    setSort: (state, action: PayloadAction<SortConfig>) => {
      state.filter.sort = action.payload;
    },
    setSelectedToken: (state, action: PayloadAction<string | null>) => {
      state.selectedTokenId = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setTokens,
  updateToken,
  updateTokenPrice,
  setFilter,
  setSort,
  setSelectedToken,
  setLoading,
  setError,
} = tokenSlice.actions;

export default tokenSlice.reducer;
