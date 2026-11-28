import type { Market } from "@/types/market";
import Dexie, { type Table } from "dexie";

export interface OfflineMarket extends Market {
    sync_status?: "synced" | "pending"; // Para saber si se creó offline
}

export interface SyncQueueItem {
    id?: number;
    entity: "products" | "markets";
    action: "CREATE" | "UPDATE" | "DELETE";
    payload: unknown;
    createdAt: number;
}

export interface SyncMeta {
    entity: string;
    lastSyncedAt: number; // Timestamp en ms
}

class AppDatabase extends Dexie {
    markets!: Table<OfflineMarket, string>;
    syncQueue!: Table<SyncQueueItem, number>;
    syncMeta!: Table<SyncMeta, string>;

    constructor() {
        super("AppLocalDB");
        // Definimos índices: id es clave primaria, created_at y market_id son indexados para paginar y filtrar rápido
        this.version(3).stores({
            markets: "id, slug, name, zone, address, stallCount, hours, description, createdAt, updatedAt, sync_status",
            syncQueue: "++id, entity, createdAt",
            syncMeta: "entity"
        });
    }
}

export const db = new AppDatabase();