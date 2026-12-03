import { defineConfig } from "cf/config";

// TillCounter: static page served by a Worker on a custom domain.
export default defineConfig({
  worker: {
    name: "tillcounter",
    compatibilityDate: "2026-12-03",
    assets: { htmlHandling: "auto-trailing-slash", notFoundHandling: "none" },
    domains: ["till.greenvillebeverage.com"],
    workersDev: false,
    previewUrls: false,
  },
});
