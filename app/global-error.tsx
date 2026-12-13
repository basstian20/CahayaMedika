"use client";

import * as Sentry from "@sentry/nextjs";
import NextError from "next/error";
import { useEffect } from "react";

// Menangkap error render React di mana pun dalam App Router dan mengirimnya ke Sentry.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="id">
      <body>
        {/* App Router tidak memberi kode status; 0 menampilkan pesan umum. */}
        <NextError statusCode={0} />
      </body>
    </html>
  );
}
