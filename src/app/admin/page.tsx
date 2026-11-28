"use client";

import { PanelShell } from "@/components/layout/PanelShell";
import { adminNav } from "@/components/layout/navItems";
import { StatCard } from "@/components/ui/StatCard";
import { DataTable } from "@/components/ui/DataTable";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/Icon";
import { adminMetrics, /*adminStallRows,*/ recentActivity } from "@/lib/data/dashboard";
//import { markets } from "@/lib/data/markets";
import { MarketsProvider, useMarkets } from "@/context/MarketProvider";
import { marketColumns } from "./components/marketColumns";
//import { stallColumns } from "./components/stallColumns";
import Link from "next/link";

export default function AdminPage() {
  return (
    <PanelShell role="Administrador" navLabel="Administración" nav={adminNav}>
      <header className="panel-head panel-head--plain">
        <div>
          <h1>Panel administrativo</h1>
          <p className="muted">Supervisión de mercados, puestos y pedidos de la plataforma.</p>
        </div>
      </header>

      <section id="resumen" aria-labelledby="resumen-general">
        <SectionTitle id="resumen-general" title="Resumen general" />
        <div className="grid grid--stats">
          {adminMetrics.map((metric) => (
            <StatCard key={metric.label} metric={metric} />
          ))}
        </div>
      </section>

      <div className="quick">
        <Link href="/admin#mercados" className="card quick__item"><Icon name="store" size={22} />Administrar mercados<Icon name="chevronRight" size={16} /></Link>
        <Link href="/admin#puestos" className="card quick__item"><Icon name="grid" size={22} />Administrar puestos<Icon name="chevronRight" size={16} /></Link>
      </div>

      <section id="mercados" className="panel-section" aria-labelledby="t-mercados">
        <SectionTitle id="t-mercados" title="Mercados" />
        <MarketsProvider>
          <DataTable caption="Mercados registrados" columns={marketColumns} useHook={useMarkets} rowKey={(m) => m.id} />
        </MarketsProvider>
      </section>

      {/* <section id="puestos" className="panel-section" aria-labelledby="t-puestos">
        <SectionTitle id="t-puestos" title="Puestos" />
        <DataTable caption="Puestos registrados" columns={stallColumns} rows={adminStallRows} rowKey={(r) => r.stallSlug} />
      </section> */}

      <section id="actividad" className="panel-section" aria-labelledby="t-actividad">
        <SectionTitle id="t-actividad" title="Actividad reciente" />
        <ul className="activity">
          {recentActivity.map((item) => (
            <li key={item.id} className="card activity__item">
              <span className="activity__icon"><Icon name={item.icon} size={18} /></span>
              <p>{item.text}</p>
              <time className="muted">{item.time}</time>
            </li>
          ))}
        </ul>
      </section>
    </PanelShell>
  );
}
