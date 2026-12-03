import type { Metadata } from "next";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Catalogue" };

export default function CataloguePage() {
  return (
    <section className="page-section">
      <p className="eyebrow">PYZ Enterprises</p>
      <h1>Product catalogue</h1>
      <p className="page-lede">Browse published catalogue listings.</p>
      <SetupNotice>
        Published catalogue data and search are not connected in this environment yet.
      </SetupNotice>
    </section>
  );
}
