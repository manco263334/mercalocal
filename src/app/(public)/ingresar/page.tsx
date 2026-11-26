"use client";

import { Logo } from "@/components/layout/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useState } from "react";
import { handleLogin } from "./actions/handleLogin";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { refreshUser } = useAuth();
  const router = useRouter();

  return (
    <div className="container page auth">
      <div className="card auth__card">
        <Logo />
        <h1>Ingresa a tu cuenta</h1>
        <p className="muted">Consulta tus pedidos y pide de nuevo en tus puestos favoritos.</p>
        <form className="form" aria-label="Formulario de ingreso">
          <Input 
            id="correo" 
            type="email" 
            label="Correo electrónico" 
            placeholder="nombre@correo.com"
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input 
            id="clave" 
            type="password" 
            label="Contraseña" 
            placeholder="Tu contraseña"
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button variant="ghost" size="sm">Recuperar contraseña</Button>

          <Button 
            size="lg" 
            fullWidth
            onClick={async () => {
              const data = new FormData();
              data.append("email", email);
              data.append("password", password);

              const result = await handleLogin(data);

              if (result?.error) {
                Swal.fire({
                  text: result.error,
                  icon: "error"
                });
                return
              }

              await Promise.all ([
                Swal.fire ({
                  text: "Bienvenido de vuelta",
                  icon: "success"
                }), 
                refreshUser()
              ]);

              router.push("/");
            }}
          >
            Ingresar
          </Button>
        </form>
        <p className="auth__alt">
          ¿Aún no tienes cuenta? <Link href="/registro">Crear una cuenta</Link>
        </p>
      </div>
    </div>
  );
}
