import type { Market, MarketSupabase } from "@/types/market";

export function marketSupabaseToMarket(rawMarket: MarketSupabase): Market {
    return {
        id: rawMarket.id,
        slug: rawMarket.slug,
        name: rawMarket.name,
        zone: rawMarket.zone,
        address: rawMarket.address,
        stallCount: rawMarket.stallCount,
        hours: rawMarket.hours,
        description: rawMarket.description,
        createdAt: rawMarket.createdAt,
        updatedAt: rawMarket.updatedAt,
        categories: []
    } as Market;
}