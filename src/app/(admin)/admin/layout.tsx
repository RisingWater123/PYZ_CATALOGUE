import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdminNavigation } from "@/components/admin/admin-navigation";
import { SetupNotice } from "@/components/ui/setup-notice";
import { signOut } from "@/app/(admin-auth)/admin/login/actions";
import { getAdminAccess } from "@/lib/supabase/admin";
import { getPublicEnvironment } from "@/lib/env";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const environment = getPublicEnvironment();
  if (!environment.supabaseUrl || !environment.supabasePublishableKey) {
    return (
      <main className="error-page">
        <h1>Administrator access is not configured</h1>
        <SetupNotice>
          Add the Supabase project URL and publishable key to this environment.
        </SetupNotice>
        <Link className="text-link" href="/admin/login">
          Go to administrator sign in
        </Link>
      </main>
    );
  }

  let access;
  try {
    access = await getAdminAccess();
  } catch {
    return (
      <main className="error-page">
        <h1>Administrator access is unavailable</h1>
        <SetupNotice>Supabase could not confirm this session. Try signing in again.</SetupNotice>
        <Link className="text-link" href="/admin/login">
          Go to administrator sign in
        </Link>
      </main>
    );
  }

  if (access.status === "unauthenticated") redirect("/admin/login");
  if (access.status === "unauthorized") redirect("/admin/login?error=not-authorized");

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-brand" href="/admin">
          PYZ <span>Catalogue admin</span>
        </Link>
        <AdminNavigation />
      </aside>
      <div className="admin-content">
        <header className="admin-topbar">
          <span>Administrator dashboard</span>
          <form action={signOut}>
            <button className="admin-signout" type="submit">
              Sign out
            </button>
          </form>
        </header>
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
