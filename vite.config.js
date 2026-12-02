import { defineConfig } from "vite";

export default defineConfig({
  base: "/movie-club-ui/",
  test: {
    environment: "jsdom"
  }
});
