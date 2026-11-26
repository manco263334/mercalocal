import { MarketCardSkeleton } from "./MarketCardSkeleton";

interface MarketsGridSkeletonProps {
    count?: number;
}

export function MarketsGridSkeleton({ count = 6 }: MarketsGridSkeletonProps) {
    return (
        <div className="grid grid--markets">
            {Array.from({ length: count }).map((_, index) => (
                <MarketCardSkeleton key={`market-skeleton-${index}`} />
            ))}
        </div>
    );
}