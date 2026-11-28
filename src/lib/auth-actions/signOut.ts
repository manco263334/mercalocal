import { createClient } from "@/utils/supabase/supabase.client";

export async function signOut() {
    const supabase = createClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
        console.error(error);
        throw error;
    }
}