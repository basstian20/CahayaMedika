import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "@/lib/shared/sentry-options";

Sentry.init({
  ...sentryOptions,
  // Log JSON dari lib/shared/logger.ts (console.log/warn/error) ikut masuk Sentry Logs,
  // tersambung ke error dan trace request yang sama. Logger tetap tidak berubah.
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["log", "warn", "error"] })],
});
