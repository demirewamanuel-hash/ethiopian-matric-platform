import Link from "next/link";
import { SiteNav } from "@/components/layout/site-nav";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
        <Link href="/dashboard" className="rounded-md text-base font-semibold tracking-tight">
          Matric Prep
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
