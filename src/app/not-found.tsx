import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p>The page may have moved or is not available.</p>
      <Link className="button button--primary" href="/">
        Return to catalogue home
      </Link>
    </main>
  );
}
