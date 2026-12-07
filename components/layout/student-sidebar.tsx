"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

type NavItem = { href: string; label: string; activePrefixes?: string[] };
type NavSection = { heading: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    heading: "Learning",
    items: [
      { href: "/dashboard", label: "Dashboard" },
      { href: "/courses", label: "My Courses" },
      {
        href: "/practice",
        label: "Practice & Tests",
        activePrefixes: ["/practice", "/tests", "/results"],
      },
      { href: "/bookmarks", label: "Bookmarks" },
    ],
  },
  {
    heading: "My performance",
    items: [
      { href: "/progress", label: "My Progress" },
      { href: "/progress#test-history", label: "Test History" },
    ],
  },
  {
    heading: "Account",
    items: [
      { href: "/profile", label: "My Profile" },
      { href: "/settings", label: "Settings" },
    ],
  },
];

function isActive(pathname: string, item: NavItem) {
  if (item.href.includes("#")) return false;
  const prefixes = item.activePrefixes ?? [item.href];
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

export function StudentSidebar() {
  const pathname = usePathname();

  return (
    <aside className="border-b border-border bg-card lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0">
      <div className="flex flex-col gap-4 px-4 py-4 lg:h-full lg:gap-6 lg:px-5 lg:py-6">
        <Link href="/dashboard" className="text-lg font-semibold text-primary">
          Matric Prep
        </Link>
        <nav aria-label="Student" className="overflow-x-auto">
          <div className="flex min-w-max gap-6 lg:min-w-0 lg:flex-col">
            {navSections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-1">
                <p className="hidden px-3 text-xs font-medium tracking-wider text-muted-foreground uppercase lg:block">
                  {section.heading}
                </p>
                <ul className="flex gap-1 lg:flex-col">
                  {section.items.map((item) => {
                    const active = isActive(pathname, item);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "inline-flex rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                            active
                              ? "bg-primary/10 text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>
        <button
          type="button"
          disabled
          title="Available once sign-in is connected"
          className="self-start rounded-md px-3 py-2 text-sm font-medium text-muted-foreground disabled:opacity-60 lg:mt-auto"
        >
          Log out
        </button>
      </div>
    </aside>
  );
}
