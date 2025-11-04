"use client";
import Link from "next/link";
import { Container } from "@/components/container";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import type { Route } from "next";

const links = [
  { href: "/" as Route,          label: "Home" },
  { href: "/suggest" as Route,   label: "Autocomplete" },
  { href: "/translate" as Route, label: "Translate & Map" },
  { href: "/ingest" as Route,    label: "Bundle Ingest" },
  { href: "/lookup" as Route,    label: "Lookup" },
  { href: "/validate" as Route, label: "Validate" },
] satisfies ReadonlyArray<{ href: Route; label: string }>;

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur dark:bg-gray-900/80 dark:border-gray-800">
      <Container>
        <nav className="flex h-14 items-center gap-6">
          <Link href="/" className="font-semibold">Terminology Service — NAMASTE ↔ ICD-11</Link>
          <div className="flex items-center gap-4 text-sm">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn("hover:text-brand", pathname === l.href && "text-brand font-medium")}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}
