import type { Market, MarketSupabase } from "@/types/market";

export function marketSupabaseToMarket(rawMarket: MarketSupabase): Market {
    return {
        id: rawMarket.id,
        slug: rawMarket.slug,
        name: rawMarket.name,
        zone: rawMarket.zone,
        address: rawMarket.address,
        stallCount: rawMarket.stall_count,
        hours: rawMarket.hours,
        description: rawMarket.description,
        createdAt: rawMarket.created_at,
        updatedAt: rawMarket.updated_at,
        categories: []
    } as Market;
}