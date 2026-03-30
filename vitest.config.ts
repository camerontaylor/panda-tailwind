import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        globals: true,
        include: ["tests/**/*.{spec,test}.{ts,tsx}"],
        exclude: ["node_modules", "dist"],
    },
});
