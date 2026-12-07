import Link from "next/link";
import { BookOpen, ClipboardCheck, LineChart, type LucideIcon } from "lucide-react";

type QuickAction = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

const quickActions: QuickAction[] = [
  {
    href: "/courses",
    label: "Browse courses",
    description: "Open a grade, subject, or unit.",
    icon: BookOpen,
  },
  {
    href: "/practice",
    label: "Start practice",
    description: "Choose a topic, a unit, or a mixed test.",
    icon: ClipboardCheck,
  },
  {
    href: "/progress",
    label: "View progress",
    description: "See scores and the topics to revise.",
    icon: LineChart,
  },
];

export function QuickActions() {
  return (
    <section aria-labelledby="quick-actions-heading" className="flex flex-col gap-4">
      <h2 id="quick-actions-heading" className="text-xl font-semibold tracking-tight">
        Quick actions
      </h2>
      <ul className="grid gap-4 md:grid-cols-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <li key={action.href}>
              <Link
                href={action.href}
                className="group flex h-full flex-col gap-3 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
              >
                <Icon aria-hidden="true" className="size-5 text-primary" />
                <span className="font-medium text-foreground group-hover:text-primary">
                  {action.label}
                </span>
                <span className="text-sm text-muted-foreground">{action.description}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
