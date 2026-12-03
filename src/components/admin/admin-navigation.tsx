"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Products", "/admin/products"],
  ["Featured products", "/admin/featured-products"],
  ["Site identity", "/admin/site-identity"],
] as const;

export function AdminNavigation() {
  const pathname = usePathname();

  return (
    <nav className="admin-navigation" aria-label="Administrator navigation">
      <p className="admin-navigation__label">Catalogue</p>
      {links.map(([label, href]) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className="admin-navigation__link"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
