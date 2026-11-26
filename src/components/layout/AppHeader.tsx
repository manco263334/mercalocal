"use client";

import { mainNav } from "./navItems";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthProvider";
import Link from "next/link";
import LoginButton from "./LoginButton";

export function AppHeader() {
  const { user } = useAuth();

  return (
    <header className="app-header">
      <div className="container app-header__bar">
        <Logo />
        <nav aria-label="Principal" className="app-header__nav">
            { 
              mainNav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              )) 
            }
            {
              user && user.roles.includes("Administrador") &&
              <Link key="admin" href="admin">
                Panel de administrador
              </Link>
            }
        </nav>
        <div className="app-header__actions">
          <Button href="/carrito" variant="ghost" size="sm" icon="cart" ariaLabel="Ir al carrito" />
          <LoginButton />
        </div>
      </div>
      <div className="awning" aria-hidden="true" />
    </header>
  );
}
