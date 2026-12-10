import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // Define `base` because this deploys to user.github.io/repo-name/
  server: {
    port: 2001,
    open: true,
  },
  build: {
    // Do not inline images and assets to avoid the phaser error
    // "Local data URIs are not supported"
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        // Phaser in its own chunk: game-code deploys no longer invalidate the cached engine
        codeSplitting: {
          groups: [{ test: /node_modules[\\/]phaser[\\/]/, name: "phaser" }],
        },
      },
    },
  },
});