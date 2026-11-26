export interface PaginatedResponse<T> {
    items: Array<T>;
    nextCursor: string | null;
    hasMore: boolean;
}

interface Pagination<Filter> {
    cursor: string | null,
    limit: number,
    filter?: Filter
}

export type CursorFetcher<T, TFilter = void> = 
    (pagination: Pagination<TFilter>) => Promise<PaginatedResponse<T>>;