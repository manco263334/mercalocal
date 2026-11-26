"use client";

import type { CursorFetcher } from "@/types/pagination";
import type { BaseEntity } from "@/types/base";
import { createContext, useContext } from "react";
import { useCursorPagination } from "@/hooks/useCursorPagination";

export function createCursorContext<T extends BaseEntity, TFilter = void>(
    entityName: string,
    fetcher: CursorFetcher<T, TFilter>,
    defaultLimit: number = 10
) {
    type ContextValue = ReturnType<typeof useCursorPagination<T, TFilter>>;

    const Context = createContext<ContextValue | undefined>(undefined);

    function Provider({
        children,
        initialFilter,
    }: {
        children: React.ReactNode;
        initialFilter?: TFilter;
    }) {
        const pagination = useCursorPagination<T, TFilter>({
            fetcher,
            limit: defaultLimit,
            initialFilter,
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