import type { Market, StallStatus } from "@/types/market";
import type { Column } from "@/components/ui/DataTable";
import type { BadgeTone } from "@/components/ui/Badge";
import { Badge } from "@/components/ui/Badge";
import { marketActivity } from "@/lib/data/dashboard";

const statusConfig: Record<StallStatus, { label: string; tone: BadgeTone }> = {
  activo: { label: "Activo", tone: "green" },
  pausado: { label: "Pausado", tone: "gray" },
  revision: { label: "En revisión", tone: "yellow" },
};

export function StatusBadge({ status }: { status: StallStatus }) {
  const { label, tone } = statusConfig[status];
  return <Badge tone={tone}>{label}</Badge>;
}

export const marketColumns: Array<Column<Market>> = [
  { header: "Mercado", cell: (m) => <span className="strong">{m.name}</span> },
  { header: "Zona", cell: (m) => m.zone },
  { header: "Puestos", cell: (m) => m.stallCount },
  { header: "Pedidos hoy", cell: (m) => marketActivity[m.id]?.ordersToday ?? 0 },
  { header: "Estado", cell: (m) => <StatusBadge status={marketActivity[m.id]?.status ?? "activo"} /> },
];