"use client";

import type { CursorFetcher } from "@/types/pagination";
import type { BaseEntity } from "@/types/base";
import type { Table } from "dexie";
import { useState, useCallback, useEffect } from "react";
import { useLiveQuery } from "dexie-react-hooks";
import { db } from "@/lib/db";

interface OfflinePaginationOptions<T extends BaseEntity, TFilter> {
    entityKey: string;
    table: Table<T, string, T>;
    fetcher: CursorFetcher<T, TFilter>;
    limit?: number;
    orderByField?: keyof T & string;
    initialFilter?: TFilter;
    ttlMs?: number;
}

const ONE_HOUR_MS = 60 * 60 * 1000;

export function useOfflineCursorPagination<T extends BaseEntity, TFilter>({
    table,
    fetcher,
    entityKey,
    limit = 10,
    ttlMs = ONE_HOUR_MS,
    orderByField = "createdAt",
    initialFilter: TFilter = undefined
}: OfflinePaginationOptions<T, TFilter>) {
    const [visibleCount, setVisibleCount] = useState(limit);
    const [serverCursor, setServerCursor] = useState<string | null>(null);
    const [hasMoreServer, setHasMoreServer] = useState(true);
    const [isSyncing, setIsSyncing] = useState(false);

    // 1. Lectura reactiva desde IndexedDB
    const localItems = useLiveQuery (
        () => table.orderBy(orderByField).reverse().limit(visibleCount).toArray(),
        [table, visibleCount]
    );

    const totalLocalCount = useLiveQuery(() => table.count(), [table]) ?? 0;

    // 2. Sincronización con el servidor
    const syncFromServer = useCallback (
        async (cursorToUse: string | null, isFreshRefresh = false) => {
            if (!navigator.onLine || isSyncing) return;

            setIsSyncing(true);

            try {
                // Si es un refresco completo, pedimos al menos tantos registros como el usuario ya tenía visibles
                const fetchLimit = isFreshRefresh ? Math.max(limit, visibleCount) : limit;
                const res = await fetcher({ cursor: cursorToUse, limit: fetchLimit });

                //console.log("Respuesta del server action:", res);

                if (res.items.length > 0) {
                    // Sobreescribe registros modificados y agrega nuevos
                    await table.bulkPut(res.items);
                }

                // Actualizamos el timestamp de vigencia si sincronizamos desde el inicio
                if (cursorToUse === null) {
                    await db.syncMeta.put({
                        entity: entityKey,
                        lastSyncedAt: Date.now(),
                    });
                }

                setServerCursor(res.nextCursor);
                setHasMoreServer(res.hasMore);
            } catch (err) {
                console.error(`Fallo al sincronizar ${entityKey}:`, err);
            } finally {
                setIsSyncing(false);
            }
        },
        [entityKey, fetcher, isSyncing, limit, table, visibleCount]
    );

    // 3. Evaluar si el caché expiró (TTL > 1 hora)
    const checkAndSyncIfExpired = useCallback(async () => {
        const meta = await db.syncMeta.get(entityKey);
        const isExpired = !meta || Date.now() - meta.lastSyncedAt > ttlMs;

        if (isExpired) {
            await syncFromServer(null, true);
        }
    }, [entityKey, syncFromServer, ttlMs]);

    // Ejecutar al montar y cada vez que el usuario regrese a la pestaña/app
    useEffect(() => {
        checkAndSyncIfExpired();

        const onVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                checkAndSyncIfExpired();
            }
        };

        document.addEventListener("visibilitychange", onVisibilityChange);
        return () => document.removeEventListener("visibilitychange", onVisibilityChange);
    }, [checkAndSyncIfExpired]);

    const loadMore = useCallback(async () => {
        setVisibleCount((prev) => prev + limit);

        if (hasMoreServer) {
            await syncFromServer(serverCursor, false);
        }

    }, [limit, hasMoreServer, serverCursor, syncFromServer]);

    // 4. Función explícita para invalidar caché tras crear/editar/borrar
    const invalidateCache = useCallback(async () => {
        await db.syncMeta.delete(entityKey); // Expira el TTL al instante
        await syncFromServer(null, true);    // Re-descarga datos frescos
    }, [entityKey, syncFromServer]);

    return {
        items: localItems ?? [],
        isLoading: localItems === undefined,
        isSyncing,
        hasMore: visibleCount < totalLocalCount || hasMoreServer,
        loadMore,
        invalidateCache
    };
}