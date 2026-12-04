import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

// Reads the request configuration from src/i18n/request.ts.
const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // Workspace packages ship TypeScript source; Next compiles them.
  transpilePackages: ["@aidea/core", "@aidea/db", "@aidea/hotel", "@aidea/ui"],
  poweredByHeader: false,
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);
