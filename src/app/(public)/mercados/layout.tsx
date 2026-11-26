import MarketsList from "./page";
import { MarketsProvider } from "@/context/MarketProvider";

export default function MarketsPage() {
    return (
        <MarketsProvider>
            <MarketsList />
        </MarketsProvider>
    );
}