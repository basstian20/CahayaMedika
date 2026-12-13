// Opsi Sentry bersama untuk browser, server Node.js, dan edge (Deployment Plan §6:
// "Sentry free tier direkomendasikan sebagai upgrade" — Tech Spec §6). Pola sama dengan
// cafe-web di org Sentry noble-dev.
//
// - DSN boleh publik, karena itu memakai NEXT_PUBLIC_SENTRY_DSN. Kosong = Sentry mati
//   (dev lokal tanpa DSN tetap jalan normal, tidak ada event terkirim).
// - SENTRY_ENVIRONMENT diturunkan dari VERCEL_ENV saat build (next.config.mjs), jadi
//   event Production dan Preview terpisah di Sentry.
// - Data seminimal mungkin: ini aplikasi klinik, jadi info user, cookie (session Supabase
//   Auth) dan body request/response admin tidak dikirim ke Sentry.

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN || undefined;
const environment = process.env.SENTRY_ENVIRONMENT || "development";
const isLocal = environment === "development";

export const sentryOptions = {
  dsn,
  enabled: Boolean(dsn),
  environment,
  // Lokal: semua trace terkirim agar mudah diverifikasi. Preview/Production: 10% dulu,
  // cukup untuk skala klinik dan aman untuk kuota free tier.
  tracesSampleRate: isLocal ? 1.0 : 0.1,
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpBodies: [],
  },
};
