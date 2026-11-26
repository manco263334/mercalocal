import type { Market } from "@/types/market";
import { getStallsByMarket } from "@/lib/data/markets";
import { MarketCard } from "./MarketCard";

export function MarketGrid({ markets }: { markets: Omit<Market, "createdAt">[] }) {
  return (
    <div className="grid grid--markets">
      {markets.map((market) => (
        <MarketCard key={market.id} market={market} stalls={getStallsByMarket(market.id)} />
      ))}
    </div>
  );
}
