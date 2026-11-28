import { JSX, PropsWithChildren } from "react";

export type GetProviderContext<T> = 
    ({ children, initialFilter }: PropsWithChildren & {
        initialFilter?: T
    }) => JSX.Element

export type GetHookContent<T> = () => {
    items: Array<T>;
    isLoading: boolean;
    isSyncing: boolean;
    hasMore: boolean;
    loadMore: () => Promise<void>;
    invalidateCache: () => Promise<void>;
}

export interface GetContextResult<TFilter, TContent> {
    Provider: GetProviderContext<TFilter>;
    useEntityContext: GetHookContent<TContent>;
}