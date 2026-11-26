import { SupabaseClient, User as UserSupabase } from "@supabase/supabase-js";
import { User } from "@/types/user";

export async function userSupabaseToUser(userSupabase: UserSupabase | null, supabase: SupabaseClient): Promise<User | null> {
    if (userSupabase === null || userSupabase.email === null) {
        return null
    }

    const { data } = await supabase
        .schema("public")
        .from("users")
        .select("id, email, name, username, roles")
        .filter("email", "eq", userSupabase.email)
        .limit(1);

    if (data === null) return null;

    return data[0] as User;
}