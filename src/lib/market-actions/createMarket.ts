"use server";

import { Market } from "@/types/market";
import { createClient } from "@/utils/supabase/supabase.server";
import { cookies } from "next/headers";

export async function createMarket(market: Market) {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { categories, updatedAt, ...data } = market;

    const { error, data: _ } = await supabase
        .schema("public")
        .from("markets")
        .insert(data)

    if (error) throw error;

    return { ...data, categories };
}