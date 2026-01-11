import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Set this to your GitHub repo name so assets work on GitHub Pages
  base: "/rd-corps/",
});
