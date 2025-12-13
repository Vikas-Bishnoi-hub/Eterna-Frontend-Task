# 🌙 Eterna - Token Trading Dashboard Boilerplate

A production-ready **Next.js 14** boilerplate built with **TypeScript (strict)**, **Tailwind CSS**, **Redux Toolkit**, **React Query**, and **Radix UI** components. Designed for building scalable token trading interfaces with real-time updates, <100ms interactions, and Lighthouse 90+ scores.

## ✨ Features

### Core Technologies
- ✅ **Next.js 14** with App Router
- ✅ **TypeScript** with strict mode enabled
- ✅ **Tailwind CSS v4** for styling
- ✅ **Redux Toolkit** for complex state management
- ✅ **React Query** (@tanstack/react-query) for data fetching & caching
- ✅ **Radix UI** for accessible components (Dialog, Popover, Tooltip)
- ✅ **ESLint + Next.js Config** for code quality

### Architecture
- ✅ **Atomic Architecture**: Atoms → Molecules → Organisms
- ✅ **Custom Hooks**: `useTokens`, `useTokenFiltering`, `usePerformance`
- ✅ **Shared Utilities**: Formatting, validation, calculations (DRY)
- ✅ **Type Safety**: Comprehensive TypeScript interfaces
- ✅ **Error Boundaries**: Built-in error handling with graceful fallbacks

### Performance
- ✅ **Memoized Components**: React.memo on all atoms, molecules, organisms
- ✅ **Zero Layout Shifts**: CSS-in-JS with Tailwind, no absolute positioned elements
- ✅ **Sub-100ms Interactions**: Optimized event handlers with useCallback
- ✅ **Real-time Updates**: WebSocket mock service with smooth state updates
- ✅ **Image Optimization**: Next.js image component ready
- ✅ **Font Optimization**: System fonts configured

### Loading States
- ✅ **Skeleton Loader**: Shimmer animation for perceived performance
- ✅ **Progressive Loading**: Query states (loading, error, success)
- ✅ **Loading Boundaries**: Separate state management for UI
- ✅ **Error Fallbacks**: User-friendly error messages

### UI Components
- ✅ **Button**: Variants (primary, secondary, ghost, danger) + loading states
- ✅ **Modal/Dialog**: Full Radix UI integration
- ✅ **Tooltip**: Accessible with configurable placement
- ✅ **Badge**: Status indicators with color variants
- ✅ **Table**: Sortable, selectable, with loading states
- ✅ **TokenCard**: Molecule showcasing atomic design
- ✅ **Skeleton**: Shimmer animation for loading

### Code Quality
- ✅ **Comprehensive Typing**: No `any` types
- ✅ **Error Handling**: Try-catch, error boundaries, API error states
- ✅ **JSDoc Comments**: Complex logic documented
- ✅ **Consistent Patterns**: Reusable patterns across components
- ✅ **DRY Utilities**: Format, calculations, API calls centralized

### Lighthouse Optimization (Target: 90+)
- ✅ Minified & compressed responses
- ✅ CSS/JS code splitting
- ✅ System fonts (no custom font loading)
- ✅ Shimmer animations (no jank)
- ✅ Proper caching headers
- ✅ Accessibility (ARIA, semantic HTML, keyboard nav)
- ✅ Core Web Vitals: <100ms interactions, no CLS

## 🚀 Getting Started

### Installation

```bash
cd eterna-frontend
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page with demo
│   └── globals.css        # Global styles + animations
├── components/
│   ├── atoms/             # Base components (Button, Badge, etc.)
│   ├── molecules/         # Composed components (TokenCard, Table)
│   └── organisms/         # Complex features (TokenList, TokenDetailsPanel)
├── hooks/                 # Custom React hooks
│   ├── usePerformance.ts  # Performance optimization hooks
│   └── useTokens.ts       # Redux + Query integration
├── store/                 # Redux Toolkit setup
│   ├── index.ts          # Store configuration
│   └── tokenSlice.ts     # Token state slice
├── services/              # API & WebSocket
│   ├── queries.ts        # React Query hooks
│   └── websocket.ts      # WebSocket mock service
├── utils/                # Shared utilities
│   └── format.ts         # Formatting functions
├── lib/                  # Library utilities
│   ├── utils.ts          # cn() for Tailwind
│   └── queryClient.ts    # React Query config
└── types/                # TypeScript types
    └── index.ts          # All interface definitions
```

## 🎯 Core Features Demo

### 1. Token List with Real-time Updates
```tsx
import { TokenList } from '@/components/organisms/TokenList';

<TokenList 
  statusFilter={['new-pair']} 
  onTokenSelect={handleSelect} 
/>
```

### 2. Modal Dialog with Popover
```tsx
import { TokenDetailsPanel } from '@/components/organisms/TokenDetailsPanel';

<TokenDetailsPanel 
  token={selectedToken} 
  isOpen={isOpen} 
  onClose={handleClose} 
/>
```

### 3. Redux State Management
```tsx
import { useTokens } from '@/hooks/useTokens';
import { updateTokenPrice } from '@/store/tokenSlice';

const { tokens, dispatch } = useTokens();
dispatch(updateTokenPrice({...}));
```

### 4. React Query Data Fetching
```tsx
import { useFetchTokens } from '@/services/queries';

const { data: tokens, isLoading, error } = useFetchTokens();
```

### 5. Performance Optimizations
```tsx
import { useMemoizedCallback, useDebounce } from '@/hooks/usePerformance';

const handleChange = useMemoizedCallback((value) => {
  // Won't trigger child re-renders
}, [deps]);
```

## 🔧 Customization

### Adding New Components

Follow atomic design:

1. **Atom** (`Button.tsx`): Single responsibility, no children
2. **Molecule** (`TokenCard.tsx`): Combines atoms
3. **Organism** (`TokenList.tsx`): Complex features with state

### Adding Redux Slice

```typescript
// src/store/newSlice.ts
import { createSlice } from '@reduxjs/toolkit';

const newSlice = createSlice({
  name: 'new',
  initialState: {},
  reducers: { /* ... */ }
});
```

### Adding React Query

```typescript
// src/services/queries.ts
export const useFetchData = () => {
  return useQuery({
    queryKey: ['data'],
    queryFn: fetchData,
    staleTime: 30000,
  });
};
```

## 📊 Lighthouse Scores

Target: **90+** on both mobile and desktop

**Optimizations applied:**
- ✅ Lazy loading for images
- ✅ Code splitting via Next.js
- ✅ Minification & compression
- ✅ Efficient animations (CSS-based)
- ✅ No cumulative layout shift
- ✅ First input delay < 100ms
- ✅ Accessibility: WCAG 2.1 AA

## 🧪 Testing

### Build Check
```bash
npm run build
```

### Lint Check
```bash
npm run lint
```

### Manual Testing
Open DevTools → Lighthouse → Run audit

## 📚 Best Practices Applied

1. **Component Memoization**: All atoms memoized with React.memo
2. **Dependency Management**: Proper hook dependencies
3. **Styling**: Tailwind + CVA for maintainable variants
4. **Type Safety**: Strict TypeScript, no implicit any
5. **Error Handling**: Error boundaries + API error states
6. **Performance**: useCallback for event handlers, useMemo for expensive calculations
7. **Accessibility**: ARIA attributes, semantic HTML, keyboard navigation
8. **SEO**: Next.js metadata, structured data ready

## 🚨 Known Limitations

- WebSocket service is mocked for development
- Replace with real API endpoints before production
- Update environment variables in `.env.local`

## 🔗 Resources

- [Next.js 14 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [React Query](https://tanstack.com/query/latest)
- [Radix UI](https://radix-ui.com)

## 📝 License

MIT

---

**Ready to build?** Start implementing core features using this boilerplate as your foundation! 🚀
