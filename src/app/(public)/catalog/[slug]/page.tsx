import type { Metadata } from "next";
import Link from "next/link";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Catalogue item" };

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <section className="page-section">
      <Link className="text-link" href="/catalog">
        ← Back to catalogue
      </Link>
      <p className="eyebrow">Catalogue item</p>
      <h1>Product details</h1>
      <SetupNotice>
        Product details are not available until a published catalogue listing is connected ({slug}).
      </SetupNotice>
    </section>
  );
}
