import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  base: "/", // مسیر پایه پروژه
  build: {
    outDir: "dist", // مسیر خروجی build
  },
});