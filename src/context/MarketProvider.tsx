"use client";

import { createCursorContext } from "./createCursorContext";
import { getMarkets } from "@/lib/market-actions/getMarkets";
import { db } from "@/lib/db";

export const {
    useEntityContext: useMarkets,
    Provider: MarketsProvider
} = createCursorContext("Markets", getMarkets, db.markets);