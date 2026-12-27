import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? "mpa" : "spa",
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/review.local/**",
      ],
    },
  },
  plugins: [react(), tailwindcss()],
}));
