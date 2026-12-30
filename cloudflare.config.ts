import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "bowlinecreativestudio",
    compatibilityDate: "2026-12-29",
    compatibilityFlags: ["nodejs_compat"],
  },
});
