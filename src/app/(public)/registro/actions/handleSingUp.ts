"use server";

import { signUp } from "@/lib/auth-actions/signUp";
import { revalidatePath } from "next/cache";

export async function handleSignUp(data: FormData) {
    try {
        await signUp(data);
    } catch (error) {
        console.error(error);
        return { error: "Ocurrió un error al crear su cuenta, intente nuevamente" }
    }

    revalidatePath("/", "layout");
    return { success: true };
}