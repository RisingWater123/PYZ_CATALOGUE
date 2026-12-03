import { ActionLink } from "@/components/ui/button";

export default function AdminIndexPage() {
  return (
    <section className="page-section">
      <p className="eyebrow">Administration</p>
      <h1>Catalogue setup</h1>
      <p className="page-lede">Choose a setup area to preview its approved interface shell.</p>
      <div className="admin-shortcuts">
        <ActionLink variant="secondary" href="/admin/products">
          Products
        </ActionLink>
        <ActionLink variant="secondary" href="/admin/featured-products">
          Featured products
        </ActionLink>
        <ActionLink variant="secondary" href="/admin/site-identity">
          Site identity
        </ActionLink>
      </div>
    </section>
  );
}
