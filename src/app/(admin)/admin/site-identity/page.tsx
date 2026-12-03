import type { Metadata } from "next";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = { title: "Site identity" };

export default function SiteIdentityPage() {
  return (
    <section className="page-section">
      <p className="eyebrow">Public website</p>
      <h1>Site identity</h1>
      <SetupNotice>
        Editing the display name, catalogue descriptor, and optional logo is approved. Save and
        upload behavior are not connected.
      </SetupNotice>
    </section>
  );
}
