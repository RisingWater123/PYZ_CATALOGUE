import type { Metadata } from "next";
import Link from "next/link";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { getPublicEnvironment } from "@/lib/env";
import { SetupNotice } from "@/components/ui/setup-notice";

export const metadata: Metadata = {
  title: "Administrator sign in",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  const environment = getPublicEnvironment();
  const configured = Boolean(environment.supabaseUrl && environment.supabasePublishableKey);

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <Link className="wordmark" href="/">
          <span className="wordmark__name">PYZ Enterprises</span>
          <span className="wordmark__descriptor">Catalogue administration</span>
        </Link>
        <h1>Administrator sign in</h1>
        {configured ? null : (
          <SetupNotice>
            Supabase is not configured for this environment. Add the project URL and publishable key
            to the local environment file to enable sign-in.
          </SetupNotice>
        )}
        <AdminLoginForm configured={configured} />
      </section>
    </main>
  );
}
