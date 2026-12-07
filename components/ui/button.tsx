import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90",
  outline: "border border-border bg-card text-foreground hover:bg-muted",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
};

export function buttonVariants({
  variant = "primary",
  className,
}: { variant?: ButtonVariant; className?: string } = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    className,
  );
}
