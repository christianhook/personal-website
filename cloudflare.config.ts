import { bindings, defineConfig } from "cf/config";

export default defineConfig({
    accountId: "dd5af7c0da0239712eff03ddffe0284c",
    worker: {
        name: "personal-website",
        compatibilityDate: "2026-09-23",
        compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
        entrypoint: "@astrojs/cloudflare/entrypoints/server",
        previewUrls: true,
        observability: {
            enabled: true,
        },
        assets: {
            htmlHandling: "drop-trailing-slash",
        },
        env: {
            SESSION: bindings.kv({
                id: "94a648c7b07e4a669bd58ee0e536ff49",
            }),
            ASSETS: bindings.assets(),
            SPOTIFY_CLIENT_ID: bindings.secret(),
            SPOTIFY_CLIENT_SECRET: bindings.secret(),
            SPOTIFY_REFRESH_TOKEN: bindings.secret(),
        },
    },
});
