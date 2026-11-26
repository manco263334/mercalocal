"use client";

import { createCursorContext } from "./createCursorContext";
import { getMarkets } from "@/lib/market-actions/getMarkets";

export const {
    useEntityContext: useMarkets,
    Provider: MarketsProvider
} = createCursorContext("Markets", getMarkets);