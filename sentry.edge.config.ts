import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "@/lib/shared/sentry-options";

// Edge runtime: dipakai middleware.ts (guard UX /admin/*).
Sentry.init({
  ...sentryOptions,
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["warn", "error"] })],
});
