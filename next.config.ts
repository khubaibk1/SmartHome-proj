import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } }
  }
};
export default config;
