"use server";

import type { CursorFetcher } from "@/types/pagination";
import type { Market, MarketSupabase } from "@/types/market";
import { marketSupabaseToMarket } from "@/utils/converters/fr-marketSupabase-to-market";
import { createClient } from "@/utils/supabase/supabase.server";
import { cookies } from "next/headers";

export const getMarkets: CursorFetcher<Market> = async ({ limit = 10, cursor = null }) => {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    let query = supabase
        .schema("public")
        .from("markets")
        .select("id, slug, name, zone, address, stall_count, hours, description, created_at")
        .order("created_at", { ascending: false })
        .limit(limit + 1);

    if (cursor) {
        query = query.lt("created_at", cursor);
    }

    const { data, error } = await query;

    if (error) {
        throw new Error(error.message);
    }

    const hasMore = data.length > limit;
    const items = hasMore ? data.slice(0, limit) : data as Array<MarketSupabase>;
    const markets = items.map(marketSupabaseToMarket);
    const nextCursor = items.length > 0 ? items[items.length - 1].created_at : null;

    return {
        items: markets,
        nextCursor,
        hasMore,
    };
}