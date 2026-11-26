import { createClient } from "@/utils/supabase/supabase.client";
import { User } from "@supabase/supabase-js";

export async function getCurrentUser(): Promise<User | null> {
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();

    return data.user;
}

export async function isSignedIn(): Promise<boolean> {
    const supabase = createClient();
    const { data } = await supabase.auth.getUser();

    return data.user !== null;
}