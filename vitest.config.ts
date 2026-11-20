import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: [
      "src/**/*{problem,solution,explainer}*.{ts,tsx}",
      "src/**/*.{test,spec}.{ts,tsx}",
    ],
    passWithNoTests: true,
    environment: "jsdom",
  },
  resolve: { tsconfigPaths: true },
});
