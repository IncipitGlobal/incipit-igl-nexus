
import { useState, useEffect, useRef, useCallback } from 'react';

interface UseInfiniteScrollOptions {
  initialLimit?: number;
  loadMoreCount?: number;
  threshold?: number;
}

export function useInfiniteScroll<T>(
  data: T[],
  {
    initialLimit = 6,
    loadMoreCount = 6,
    threshold = 300
  }: UseInfiniteScrollOptions = {}
) {
  const [displayLimit, setDisplayLimit] = useState(initialLimit);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  // The displayed portion of the data
  const displayedData = data.slice(0, displayLimit);

  // Load more items
  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;
    
    setIsLoading(true);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      setDisplayLimit(prev => {
        const newLimit = prev + loadMoreCount;
        // Update hasMore flag
        if (newLimit >= data.length) {
          setHasMore(false);
        }
        return newLimit;
      });
      
      setIsLoading(false);
    }, 300);
  }, [isLoading, hasMore, data.length, loadMoreCount]);

  // Set up the intersection observer
  useEffect(() => {
    // If we already have all items, don't observe
    if (!hasMore) return;
    
    // Reset hasMore flag if data changes
    if (data.length > displayLimit) {
      setHasMore(true);
    } else {
      setHasMore(false);
    }
    
    const options = {
      root: null, // viewport
      rootMargin: `0px 0px ${threshold}px 0px`,
      threshold: 0.1,
    };
    
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry?.isIntersecting && hasMore && !isLoading) {
        loadMore();
      }
    };
    
    // Disconnect any existing observer
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    
    observerRef.current = new IntersectionObserver(handleObserver, options);
    
    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }
    
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [data, displayLimit, hasMore, isLoading, loadMore, threshold]);

  return {
    displayedData,
    isLoading,
    hasMore,
    loadMoreRef,
    loadMore
  };
}
