"use client";

import type { CursorFetcher } from "@/types/pagination";
import type { BaseEntity } from "@/types/base";
import { useState, useCallback, useEffect } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { Table } from "dexie";

interface OfflinePaginationOptions<T extends BaseEntity, TFilter> {
    table: Table<T, string>;
    fetcher: CursorFetcher<T, TFilter>;
    limit?: number;
    orderByField?: keyof T & string;
    initialFilter?: TFilter;
}

export function useOfflineCursorPagination<T extends BaseEntity, TFilter>({
    table,
    fetcher,
    initialFilter: TFilter,
    orderByField = "createdAt" as keyof T & string,
    limit = 10,
}: OfflinePaginationOptions<T, TFilter>) {
    const [visibleCount, setVisibleCount] = useState(limit);
    const [serverCursor, setServerCursor] = useState<string | null>(null);
    const [hasMoreServer, setHasMoreServer] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);

    const localItems = useLiveQuery (
        () => table
                .orderBy(orderByField)
                .reverse()
                .limit(visibleCount)
                .toArray(),
        [table, visibleCount]
    );

    const totalLocalCount = useLiveQuery(() => table.count(), [table]) ?? 0;

    const syncNextPageFromServer = useCallback (
        async (cursorToUse: string | null) => {
            if (!navigator.onLine || isSyncing) return;

            setIsSyncing(true);

            try {
                const res = await fetcher({ cursor: cursorToUse, limit });
                console.log("Respuesta cruda del Server Action:", res);

                if (res.items.length > 0) {
                    await table.bulkPut(res.items);
                }

                setServerCursor(res.nextCursor);
                setHasMoreServer(res.hasMore);
            } catch (err) {
                console.warn("Modo offline o fallo de red, usando caché local:", err);
            } finally {
                setIsSyncing(false);
            }
        },
        [fetcher, limit, table, isSyncing]
    );

    useEffect(() => {
        syncNextPageFromServer(null);
    }, []);

    const loadMore = useCallback(async () => {
        setVisibleCount((prev) => prev + limit);
        if (hasMoreServer) {
            await syncNextPageFromServer(serverCursor);
        }
    }, [limit, hasMoreServer, serverCursor, syncNextPageFromServer]);

    return {
        items: localItems ?? [],
        isLoading: localItems === undefined,
        isSyncing,
        hasMore: visibleCount < totalLocalCount || hasMoreServer,
        loadMore,
        forceSync: () => syncNextPageFromServer(null),
    };
}