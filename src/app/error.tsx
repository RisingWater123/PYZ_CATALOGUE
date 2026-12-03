"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Application route error", error);
  }, [error]);
  return (
    <main className="error-page">
      <p className="eyebrow">Something went wrong</p>
      <h1>This page could not be loaded.</h1>
      <p>Please try again. If the problem continues, return to the catalogue home page.</p>
      <button className="button button--primary" onClick={() => retry()}>
        Try again
      </button>
    </main>
  );
}
