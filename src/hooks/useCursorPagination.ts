"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { CursorFetcher } from "@/types/pagination";
import type { BaseEntity } from "@/types/base";

interface UseCursorPaginationOptions<T, TFilter> {
    fetcher: CursorFetcher<T, TFilter>;
    limit?: number;
    initialFilter?: TFilter;
    autoFetch?: boolean;
}

export function useCursorPagination<T extends BaseEntity, TFilter = void>({
    fetcher,
    limit = 10,
    initialFilter,
    autoFetch = true,
}: UseCursorPaginationOptions<T, TFilter>) {
    const [items, setItems] = useState<T[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [isLoading, setIsLoading] = useState<boolean>(autoFetch);
    const [isFetchingMore, setIsFetchingMore] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilterState] = useState<TFilter | undefined>(initialFilter);

    // Evita recrear callbacks si el fetcher viene inline
    const fetcherRef = useRef(fetcher);
    fetcherRef.current = fetcher;

    const fetchInitial = useCallback(
        async (activeFilter?: TFilter) => {
            setIsLoading(true);
            setError(null);
            try {
                const res = await fetcherRef.current({ cursor: null, limit, filter: activeFilter });

                setItems(res.items);
                setCursor(res.nextCursor);
                setHasMore(res.hasMore);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Error al cargar datos");
            } finally {
                setIsLoading(false);
            }
        },
        [limit]
    );

    const loadMore = useCallback(async () => {
        if (!hasMore || isFetchingMore || isLoading) return;

        setIsFetchingMore(true);
        setError(null);
        try {
            const res = await fetcherRef.current({ cursor, limit, filter });
            setItems((prev) => [...prev, ...res.items]);
            setCursor(res.nextCursor);
            setHasMore(res.hasMore);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Error al cargar más datos");
        } finally {
            setIsFetchingMore(false);
        }
    }, [cursor, hasMore, isFetchingMore, isLoading, limit, filter]);

    const setFilter = useCallback(
        (newFilter: TFilter) => {
            setFilterState(newFilter);
            setCursor(null);
            fetchInitial(newFilter);
        },
        [fetchInitial]
    );

    const refresh = useCallback(() => fetchInitial(filter), [fetchInitial, filter]);

    // Mutaciones locales para mantener sincronizada la UI sin re-fetching
    const prependItem = useCallback((newItem: T) => {
        setItems((prev) => [newItem, ...prev]);
    }, []);

    const updateItem = useCallback((updated: T) => {
        setItems((prev) =>
            prev.map((item) => (item.id === updated.id ? updated : item))
        );
    }, []);

    const removeItem = useCallback((id: T["id"]) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }, []);

    useEffect(() => {
        if (autoFetch) {
            fetchInitial(filter);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return {
        items,
        isLoading,
        isFetchingMore,
        hasMore,
        error,
        filter,
        setFilter,
        loadMore,
        refresh,
        prependItem,
        updateItem,
        removeItem,
    };
}