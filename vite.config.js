import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages 주소가 https://jalantir.github.io/install/ 이라 base를 맞춘다.
export default defineConfig({
  base: "/install/",
  plugins: [react()],
});
