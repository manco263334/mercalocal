"use client";

import type { User } from "@/types/user";
import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/supabase.client";
import { userSupabaseToUser } from "@/utils/converters/fr-userSupabase-to-user";
import { processSyncQueue } from "@/lib/sync-managers/market/createMarkets";

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType> ({
    user: null,
    isLoading: true,
    refreshUser: async () => {}
});

export function AuthProvider({ children }: PropsWithChildren) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const supabase = createClient();

    const refreshUser = async () => {
        const { data } = await supabase.auth.getUser();

        const user = await userSupabaseToUser(data.user, supabase);

        setUser(user);
    };

    useEffect(() => {
        const initAuth = async () => {
            const { data } = await supabase.auth.getUser();
            const user = await userSupabaseToUser(data.user, supabase);

            setUser(user);
            setIsLoading(false);
        };

        initAuth();

        const { data: { subscription } } = supabase.auth.onAuthStateChange (
            async (_event, session) => {
                const user = await userSupabaseToUser(session?.user ?? null, supabase);

                setUser(user);
                setIsLoading(false);
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, [supabase]);

    useEffect(() => {
        window.addEventListener("online", processSyncQueue);
        processSyncQueue(); // Revisar pendientes al abrir la app
        return () => window.removeEventListener("online", processSyncQueue);
    }, []);

    useEffect(() => {
        if (!navigator.onLine) return;

        window.addEventListener("online", processSyncQueue);
        processSyncQueue(); // Revisar pendientes al abrir la app
        return () => window.removeEventListener("online", processSyncQueue);
    }, [navigator.onLine]);

    return (
        <AuthContext.Provider value={{ user, isLoading, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);