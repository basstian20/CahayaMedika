import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  env: {
    // Nama lingkungan Sentry untuk browser dan server: production / preview / development.
    SENTRY_ENVIRONMENT: process.env.VERCEL_ENV || "development",
  },
};

export default withSentryConfig(nextConfig, {
  org: "noble-dev",
  project: "cahaya-medika",
  // Token hanya ada di hosting/CI; tanpa token, unggah source map dilewati dan build tetap jalan.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  widenClientFileUpload: true,
  silent: !process.env.CI,
});
