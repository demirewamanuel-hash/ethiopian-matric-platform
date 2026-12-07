"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Bookmark,
  BookOpen,
  ClipboardCheck,
  History,
  LayoutDashboard,
  LineChart,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  activePrefixes?: string[];
};

type NavSection = { heading: string; items: NavItem[] };

const navSections: NavSection[] = [
  {
    heading: "Learning",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/courses", label: "My Courses", icon: BookOpen },
      {
        href: "/practice",
        label: "Practice & Tests",
        icon: ClipboardCheck,
        activePrefixes: ["/practice", "/tests", "/results"],
      },
      { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
    ],
  },
  {
    heading: "My performance",
    items: [
      { href: "/progress", label: "My Progress", icon: LineChart },
      { href: "/progress#test-history", label: "Test History", icon: History },
    ],
  },
  {
    heading: "Account",
    items: [
      { href: "/profile", label: "My Profile", icon: UserRound },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

function isActive(pathname: string, item: NavItem) {
  if (item.href.includes("#")) return false;
  const prefixes = item.activePrefixes ?? [item.href];
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

type StudentNavProps = {
  collapsed: boolean;
  onNavigate?: () => void;
};

function StudentNav({ collapsed, onNavigate }: StudentNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Student" className="flex flex-col gap-6">
      {navSections.map((section) => (
        <div key={section.heading} className="flex flex-col gap-1">
          <p
            className={cn(
              "px-3 text-xs font-medium tracking-wider text-muted-foreground uppercase",
              collapsed && "sr-only",
            )}
          >
            {section.heading}
          </p>
          <ul className="flex flex-col gap-1">
            {section.items.map((item) => {
              const active = isActive(pathname, item);
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                      collapsed && "justify-center px-0",
                      active
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0" />
                    <span className={cn(collapsed && "sr-only")}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <button
        type="button"
        disabled
        title="Available once sign-in is connected"
        className={cn(
          "flex items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium text-muted-foreground disabled:opacity-60",
          collapsed && "justify-center px-0",
        )}
      >
        <LogOut aria-hidden="true" className="size-5 shrink-0" />
        <span className={cn(collapsed && "sr-only")}>Log out</span>
      </button>
    </nav>
  );
}

export function StudentSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen) return;

    drawerCloseRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-border bg-card px-4 py-3 lg:hidden">
        <Link href="/dashboard" className="text-lg font-semibold text-primary">
          Matric Prep
        </Link>
        <button
          type="button"
          aria-label="Open navigation"
          aria-expanded={drawerOpen}
          aria-controls="student-drawer"
          onClick={() => setDrawerOpen(true)}
          className={buttonVariants({ variant: "ghost", className: "size-10 p-0" })}
        >
          <Menu aria-hidden="true" className="size-5" />
        </button>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close navigation"
            onClick={closeDrawer}
            className="absolute inset-0 bg-foreground/40"
          />
          <div
            id="student-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Student navigation"
            className="relative flex h-full w-72 max-w-[85vw] flex-col gap-6 overflow-y-auto bg-card p-5 shadow-lg"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-lg font-semibold text-primary">Matric Prep</span>
              <button
                ref={drawerCloseRef}
                type="button"
                aria-label="Close navigation"
                onClick={closeDrawer}
                className={buttonVariants({ variant: "ghost", className: "size-10 p-0" })}
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            <StudentNav collapsed={false} onNavigate={closeDrawer} />
          </div>
        </div>
      )}

      <aside
        aria-label="Student sidebar"
        className={cn(
          "hidden border-r border-border bg-card lg:sticky lg:top-0 lg:flex lg:h-dvh lg:shrink-0 lg:flex-col lg:gap-6 lg:py-6",
          collapsed ? "lg:w-16 lg:px-2" : "lg:w-64 lg:px-4",
        )}
      >
        <div className={cn("flex items-center gap-2", collapsed ? "justify-center" : "justify-between")}>
          {!collapsed && (
            <Link href="/dashboard" className="px-2 text-lg font-semibold text-primary">
              Matric Prep
            </Link>
          )}
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            aria-controls="student-nav"
            onClick={() => setCollapsed((value) => !value)}
            className={buttonVariants({ variant: "ghost", className: "size-9 p-0" })}
          >
            {collapsed ? (
              <PanelLeftOpen aria-hidden="true" className="size-5" />
            ) : (
              <PanelLeftClose aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
        <div id="student-nav" className="overflow-y-auto">
          <StudentNav collapsed={collapsed} />
        </div>
      </aside>
    </>
  );
}
