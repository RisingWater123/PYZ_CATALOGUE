import type { Metadata } from "next";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Featured products" };

export default function FeaturedProductsPage() {
  return (
    <section className="page-section">
      <p className="eyebrow">Homepage presentation</p>
      <h1>Featured products</h1>
      <SetupNotice>
        Product selection and ordering are approved interface scope, but data and save behavior are
        not connected.
      </SetupNotice>
    </section>
  );
}
