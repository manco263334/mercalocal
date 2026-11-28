"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Input } from "@/components/ui/Input";
import { FilterChips } from "@/components/ui/FilterChips";
import { MarketGrid } from "@/components/markets/MarketGrid";
import { useMarkets } from "@/context/MarketProvider";
import { MarketsGridSkeleton } from "../../../components/markets/MarketsGridSkeleton";
import { PaginationControls } from "@/components/layout/PaginationControls";

export default function MarketsList() {
  const { items: markets, isLoading, hasMore, loadMore, isSyncing } = useMarkets();

  return (
    <div className="container page">
      <PageHeader
        title="Mercados"
        description="Elige un mercado y entra a los puestos donde sueles comprar."
      />
      <div className="toolbar">
        <Input id="busqueda-mercados" label="Buscar mercado" hideLabel icon="search" type="search" placeholder="Busca por nombre o zona" />
        <FilterChips
          label="Filtrar por categoría"
          options={["Todos", "Frutas", "Verduras", "Carnes", "Pescados", "Tortillas", "Lácteos"]}
          active="Todos"
        />
      </div>

      {isLoading ? (
        <MarketsGridSkeleton count={6} />
      ) : (
        <MarketGrid markets={markets} />
      )}

      {!isLoading && hasMore && (
        <PaginationControls
          hasMore={hasMore}
          onNext={loadMore}
          isLoading={isSyncing}
          nextLabel="Ver más mercados"
        />
      )}
    </div>
  );
}