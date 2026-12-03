import type { Metadata } from "next";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Edit product" };

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <section className="page-section">
      <p className="eyebrow">Catalogue management</p>
      <h1>Edit product</h1>
      <SetupNotice>No product data is connected for record {id}.</SetupNotice>
    </section>
  );
}
