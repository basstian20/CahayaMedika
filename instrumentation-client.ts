import * as Sentry from "@sentry/nextjs";
import { sentryOptions } from "@/lib/shared/sentry-options";

// Browser: error halaman publik dan panel admin. Tanpa Session Replay — tidak ada di
// scope (dan panel admin berisi data klinik), cukup error + tracing.
Sentry.init(sentryOptions);

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
