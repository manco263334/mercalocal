import type { Column } from "@/components/ui/DataTable";
import type { AdminStallRow } from "@/lib/data/dashboard";
import { getStallBySlug } from "@/lib/data/markets";
import { getMarketById } from "@/lib/data/markets";
import { StatusBadge } from "./marketColumns";

export const stallColumns: Column<AdminStallRow>[] = [
    { header: "Puesto", cell: (r) => <span className="strong">{getStallBySlug(r.stallSlug)?.name}</span> },
    { header: "Mercado", cell: (r) => {
        const stall = getStallBySlug(r.stallSlug);
        return stall ? getMarketById(stall.marketId)?.name : "—";
        } },
    { header: "Categoría", cell: (r) => getStallBySlug(r.stallSlug)?.category },
    { header: "Pedidos hoy", cell: (r) => r.ordersToday },
    { header: "Estado", cell: (r) => <StatusBadge status={r.status} /> }
];