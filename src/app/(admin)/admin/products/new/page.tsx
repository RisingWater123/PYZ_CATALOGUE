import type { Metadata } from "next";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Add product" };

export default function NewProductPage() {
  return (
    <section className="page-section">
      <p className="eyebrow">Catalogue management</p>
      <h1>Add product</h1>
      <SetupNotice>
        Product management is not connected to the Supabase test project yet.
      </SetupNotice>
    </section>
  );
}
