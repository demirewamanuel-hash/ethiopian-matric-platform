import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type AuthField = {
  id: string;
  label: string;
  type: "email" | "password" | "text";
  autoComplete: string;
};

type AuthFormProps = {
  title: string;
  description: string;
  fields: AuthField[];
  submitLabel: string;
  footer?: ReactNode;
};

export function AuthForm({ title, description, fields, submitLabel, footer }: AuthFormProps) {
  return (
    <Card className="flex flex-col gap-6 sm:p-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>

      <p role="status" className="rounded-md bg-accent px-3 py-2 text-sm text-accent-foreground">
        Accounts are not connected yet. This form shows the layout only.
      </p>

      <form className="flex flex-col gap-4">
        {fields.map((field) => (
          <div key={field.id} className="flex flex-col gap-1.5">
            <label htmlFor={field.id} className="text-sm font-medium">
              {field.label}
            </label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              autoComplete={field.autoComplete}
              disabled
              className="rounded-md border border-border bg-background px-3 py-2 text-sm disabled:opacity-60"
            />
          </div>
        ))}
        <button type="submit" disabled className={buttonVariants({ className: "w-full" })}>
          {submitLabel}
        </button>
      </form>

      {footer && <div className="text-sm text-muted-foreground">{footer}</div>}
    </Card>
  );
}
