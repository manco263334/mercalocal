import type { Market } from "@/types/market";
import type { OfflineMarket } from "../../db";
import { db } from "../../db";
import { createMarket } from "@/lib/market-actions/createMarket";

export async function createMarketOfflineFirst(data: Omit<Market, "id" | "createdAt" | "updatedAt">) {
    const tempMarket: OfflineMarket = {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        sync_status: "pending",
    };

    // 1. Guardar inmediatamente en la fuente de la verdad (UI se actualiza al instante)
    await db.markets.put(tempMarket);

    // 2. Encolar operación
    await db.syncQueue.add({
        entity: "markets",
        action: "CREATE",
        payload: tempMarket,
        createdAt: Date.now()
    });

    // 3. Intentar procesar la cola en segundo plano si hay red
    processSyncQueue();
}

export async function processSyncQueue() {
    if (typeof navigator === "undefined" || !navigator.onLine) return;

    const pendingTasks = await db.syncQueue.orderBy("created_at").toArray();

    for (const task of pendingTasks) {
        try {
            if (task.entity === "markets" && task.action === "CREATE") {
                const market = task.payload as OfflineMarket;
                const savedOnServer = await createMarket(market);

                // Reemplazar estado a sincronizado en IndexedDB
                await db.markets.put({ ...savedOnServer, sync_status: "synced" });
            }
            // Eliminar de la cola una vez confirmado por el servidor
            if (task.id) await db.syncQueue.delete(task.id);
        } catch {
            // Si falla (ej. se cayó la red a mitad), se detiene y reintentará luego
            break;
        }
    }
}