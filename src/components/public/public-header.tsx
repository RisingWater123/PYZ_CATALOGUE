import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PublicHeader() {
  return (
    <header className="public-header">
      <Link className="wordmark" href="/" aria-label="PYZ Enterprises catalogue home">
        <span className="wordmark__name">PYZ Enterprises</span>
        <span className="wordmark__descriptor">Communications Catalogue</span>
      </Link>
      <nav className="public-nav" aria-label="Main navigation">
        <Link href="/catalog">Catalogue</Link>
        <Button
          className="inert-action"
          type="button"
          disabled
          title="Inquiry handling is not configured yet"
        >
          Request for quotation
        </Button>
      </nav>
    </header>
  );
}
