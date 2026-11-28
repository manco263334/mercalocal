import { defaultCache } from "@serwist/next/worker";
import {
    //CacheFirst,
    ExpirationPlugin,
    NetworkFirst,
    NetworkOnly,
    Serwist,
    type PrecacheEntry, 
    type SerwistGlobalConfig
} from "serwist";

declare global {
    interface WorkerGlobalScope extends SerwistGlobalConfig {
        __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
    }
}

declare const self: WorkerGlobalScope;

const serwist = new Serwist({
    precacheEntries: [
        ...(self.__SW_MANIFEST ?? []),
        { url: "/offline", revision: "1" }
    ],
    skipWaiting: true,
    clientsClaim: true,
    navigationPreload: true,
    runtimeCaching: [
        {
            matcher: ({ url }) => 
                url.pathname.startsWith("/ingresar") || 
                url.pathname.startsWith("/registro"),
            handler: new NetworkOnly()
        },
        {
            matcher: ({ request, url }) =>
                request.destination === "document" &&
                (url.pathname.startsWith("/mercados") ||
                    url.pathname.startsWith("/puestos")),
            handler: new NetworkFirst ({
                cacheName: "pages-offline-cache",
                networkTimeoutSeconds: 5, // Si tarda más de 5s, usa caché
                plugins: [
                    new ExpirationPlugin ({
                        maxEntries: 50,
                        maxAgeSeconds: 7 * 24 * 60 * 60, // 7 días
                    }),
                ],
            }),
        },
        ...defaultCache
    ],
    fallbacks: {
        entries: [
            {
                url: "/offline", // Página de respaldo si navega a una ruta nunca visitada sin red
                matcher({ request }) {
                    return request.destination === "document";
                },
            },
        ],
    },
});

serwist.addEventListeners();