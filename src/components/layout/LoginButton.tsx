"use client";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthProvider";
import { signOut } from "@/lib/auth-actions/signOut";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function LoginButton() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    const handleSignOut = async () => {
        try {
            await signOut();
            router.push("/");
            router.refresh();
        } catch {
            Swal.fire({
                text: "Ocurrió un error al cerrar sesión, intente nuevamente",
                icon: "error"
            });
        }
    };

    if (isLoading) {
        return <Button disabled>Cargando...</Button>;
    }

    if (user) {
        return <Button onClick={handleSignOut}>Cerrar sesión</Button>;
    }

    return (
        <Button onClick={() => router.push("/ingresar")}>
            Ingresar
        </Button>
    );
}