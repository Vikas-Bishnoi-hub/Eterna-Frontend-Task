import { useCallback, useRef, useEffect } from 'react';

/**
 * Hook for memoized callbacks with dependency tracking
 * Prevents unnecessary re-renders in child components
 */
export const useMemoizedCallback = <T extends (...args: never[]) => unknown>(
  callback: T,
  deps: React.DependencyList
): T => {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, deps);

  return useCallback((...args) => callbackRef.current(...args), []) as T;
};

/**
 * Hook for optimized updates in lists
 * Prevents layout shifts by calculating sizes before render
 */
export const useStableSize = () => {
  const ref = useRef<HTMLElement>(null);
  const sizeRef = useRef({ width: 0, height: 0 });

  useEffect(() => {
    if (ref.current) {
      sizeRef.current = {
        width: ref.current.offsetWidth,
        height: ref.current.offsetHeight,
      };
    }
  }, []);

  return { ref, size: sizeRef.current };
};

/**
 * Hook for debounced values with minimal re-renders
 */
export const useDebounce = <T>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = React.useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

import React from 'react';

/**
 * Hook for intersection observer with performance optimization
 */
export const useIntersectionObserver = (
  ref: React.RefObject<HTMLElement>,
  options?: IntersectionObserverInit
) => {
  const [isVisible, setIsVisible] = React.useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [ref, options]);

  return isVisible;
};

/**
 * Hook for previous value tracking
 */
export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
};
