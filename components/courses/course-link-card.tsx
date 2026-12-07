import Link from "next/link";
import { Badge } from "@/components/ui/badge";

type CourseLinkCardProps = {
  href: string;
  title: string;
  meta?: string;
  badge?: string;
};

export function CourseLinkCard({ href, title, meta, badge }: CourseLinkCardProps) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary"
    >
      <span className="flex min-w-0 flex-col gap-1">
        <span className="font-medium text-foreground group-hover:text-primary">{title}</span>
        {meta && <span className="text-sm text-muted-foreground">{meta}</span>}
      </span>
      {badge && <Badge variant="accent">{badge}</Badge>}
    </Link>
  );
}
