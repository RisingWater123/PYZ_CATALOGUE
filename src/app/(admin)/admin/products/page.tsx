import type { Metadata } from "next";
import { ActionLink } from "@/components/ui/button";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Catalogue management</p>
          <h1>Products</h1>
        </div>
        <ActionLink href="/admin/products/new">Add product</ActionLink>
      </div>
      <SetupNotice>
        Product management screens are a route foundation only; no records or save actions are
        connected.
      </SetupNotice>
    </section>
  );
}
