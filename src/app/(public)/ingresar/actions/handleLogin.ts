"use server";

import { login } from "@/lib/auth-actions/logIn";
import { revalidatePath } from "next/cache";

export async function handleLogin(data: FormData) {
    try {
        await login(data);
    } catch (error) {
        console.error(error);
        return { error: "Ocurrió un error al validar sus datos, intente nuevamente" };
    }

    revalidatePath("/", "layout");
    return { success: true };
}