/**
 * Core type definitions for the application
 * Organized by domain for maintainability
 */

// Token types
export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChangePercent: number;
  volume24h: number;
  marketCap: number;
  status: 'new-pair' | 'final-stretch' | 'migrated';
  imageUrl?: string;
  lastUpdate: number;
}

export interface TokenWithColor extends Token {
  priceColor: 'green' | 'red' | 'neutral';
}

export interface PriceUpdate {
  tokenId: string;
  price: number;
  timestamp: number;
  changePercent: number;
}

// UI State types
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
  message?: string;
}

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export interface SortConfig {
  key: keyof Token;
  direction: 'asc' | 'desc';
}

// Filter types
export interface TokenFilter {
  status?: Token['status'][];
  searchQuery?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  sort?: SortConfig;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  status: number;
  timestamp: number;
}

export interface ErrorResponse {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// WebSocket types
export interface WebSocketMessage {
  type: 'price_update' | 'connection' | 'error';
  data: Record<string, unknown>;
  timestamp: number;
}

// Component Props types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}

export interface TooltipProps {
  content: string | React.ReactNode;
  children: React.ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
  delay?: number;
}

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  className?: string;
  count?: number;
}
