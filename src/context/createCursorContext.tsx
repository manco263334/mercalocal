"use client";

import type { CursorFetcher } from "@/types/pagination";
import type { BaseEntity } from "@/types/base";
import type { GetContextResult } from "@/types/context";
import { createContext, PropsWithChildren, useContext } from "react";
import { useOfflineCursorPagination } from "@/hooks/useCursorPagination";
import { Table } from "dexie";

export interface CreateCursorContextProps<T, TFilter> {
    entityName: string;
    fetcher: CursorFetcher<T, TFilter>;
    table: Table<T, string, T>;
    entityKey: string;
    orderByField?: keyof T & string;
    limit?: number
}

export function createCursorContext<T extends BaseEntity, TFilter = void> ({
    table,
    fetcher,
    entityKey,
    entityName,
    limit = 10,
    orderByField = "createdAt"
}: CreateCursorContextProps<T, TFilter>): GetContextResult<TFilter, T> {
    type ContextValue = ReturnType<typeof useOfflineCursorPagination<T, TFilter>>;

    const Context = createContext<ContextValue | undefined>(undefined);

    function Provider({
        children,
        initialFilter
    }: PropsWithChildren<{ initialFilter?: TFilter }>) {
        const pagination = useOfflineCursorPagination<T, TFilter>({
            entityKey,
            fetcher,
            limit,
            initialFilter,
            table,
            orderByField
        });

        //console.log({ pagination });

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