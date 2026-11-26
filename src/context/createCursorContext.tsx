"use client";

import type { CursorFetcher } from "@/types/pagination";
import type { BaseEntity } from "@/types/base";
import { createContext, PropsWithChildren, useContext } from "react";
import { useOfflineCursorPagination } from "@/hooks/useCursorPagination";
import { Table } from "dexie";

export function createCursorContext<T extends BaseEntity, TFilter = void> (
    entityName: string,
    fetcher: CursorFetcher<T, TFilter>,
    table: Table<T, string>,
    defaultLimit: number = 10
) {
    type ContextValue = ReturnType<typeof useOfflineCursorPagination<T, TFilter>>;

    const Context = createContext<ContextValue | undefined>(undefined);

    function Provider({
        children,
        initialFilter
    }: PropsWithChildren<{ initialFilter?: TFilter }>) {
        const pagination = useOfflineCursorPagination<T, TFilter>({
            fetcher,
            limit: defaultLimit,
            initialFilter,
            table
        });

        return <Context.Provider value={pagination}>{children}</Context.Provider>;
    }

    function useEntityContext() {
        const ctx = useContext(Context);

        if (!ctx) {
            throw new Error(`use${entityName} debe usarse dentro de ${entityName}Provider`);
        }

        return ctx;
    }

    return { Provider, useEntityContext };
}