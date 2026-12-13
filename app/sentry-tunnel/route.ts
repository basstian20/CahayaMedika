// Tunnel Sentry di Vercel: browser mengirim event ke /sentry-tunnel (domain sendiri, tidak
// diblokir ad blocker), lalu route ini meneruskannya ke Sentry tanpa header/cookie request.
// Hanya menerima event untuk DSN server SDK project ini.
//
// Kalau file ini tidak ada, @sentry/nextjs menulis app/sentry-tunnel/route.js sendiri saat
// build di Vercel, dan file .js itu menggagalkan type check (`allowJs: false`). Versi .ts
// ini dipakai sebagai gantinya.
export { POST } from "@sentry/nextjs/tunnel";
