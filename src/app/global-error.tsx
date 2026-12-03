"use client";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="error-page">
          <p className="eyebrow">Application error</p>
          <h1>The catalogue is temporarily unavailable.</h1>
          <button className="button button--primary" onClick={() => retry()}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
