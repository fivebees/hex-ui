import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: {
      index: "src/index.ts",
      tokens: "src/tokens/index.ts",
      primitives: "src/primitives/index.ts",
      portal: "src/portal/index.ts",
      report: "src/report/index.ts",
    },
    format: ["esm"],
    dts: true,
    sourcemap: true,
    clean: true,
    minify: false,
    platform: "browser",
    deps: {
      neverBundle: [/^react($|\/)/, /^react-dom($|\/)/, /^next($|\/)/],
    },
    banner({ fileName }) {
      if (fileName.startsWith("portal.")) return '"use client";\n';
      return "";
    },
  },
});
