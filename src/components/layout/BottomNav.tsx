"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { mainNav } from "./navItems";
import { useAuth } from "@/context/AuthProvider";

export function BottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <nav className="bottom-nav" aria-label="Navegación móvil">
      {
        mainNav.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}>
              <Icon name={item.icon} size={22} />
              <span>{item.label}</span>
            </Link>
          );
        })
      }
      {
        user && user.roles.includes("Administrador") &&
        <Link key="admin" href="admin" aria-current={pathname.startsWith("admin")}>
          <Icon name="filter" size={22} />
          <span>Panel de administrador</span>
        </Link>
      }
    </nav>
  );
}
