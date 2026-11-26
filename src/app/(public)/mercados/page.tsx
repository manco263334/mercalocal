"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Input } from "@/components/ui/Input";
import { FilterChips } from "@/components/ui/FilterChips";
import { MarketGrid } from "@/app/(public)/mercados/components/MarketGrid";
import { useMarkets } from "@/context/MarketProvider";
import { MarketsGridSkeleton } from "./components/MarketsGridSkeleton";

export default function MarketsList() {
  const { items: markets, isLoading, hasMore, loadMore } = useMarkets();

  console.log({ isLoading });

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
      {
        isLoading ? 
          <MarketsGridSkeleton count={6} />
        :
          <MarketGrid markets={markets} />
      }
    </div>
  );
}
