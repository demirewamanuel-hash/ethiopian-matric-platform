import { Card } from "@/components/ui/card";
import type { OverallProgress } from "@/lib/types";

type ProgressOverviewProps = {
  progress: OverallProgress;
};

export function ProgressOverview({ progress }: ProgressOverviewProps) {
  const { subjectCount, notesCompleted, notesTotal, averageScore } = progress;

  const items = [
    { label: "Subjects", value: String(subjectCount), detail: "Available to study" },
    {
      label: "Notes read",
      value: `${notesCompleted} of ${notesTotal}`,
      detail: "Across all subjects",
    },
    {
      label: "Average practice score",
      value: averageScore === null ? "No scores yet" : `${averageScore}%`,
      detail: "Best score per test",
    },
  ];

  return (
    <section aria-label="Overall progress">
      <dl className="grid gap-4 sm:grid-cols-3">
        {items.map((item) => (
          <Card key={item.label} className="flex flex-col gap-1 p-5">
            <dt className="text-sm font-medium text-muted-foreground">{item.label}</dt>
            <dd className="text-2xl font-semibold tracking-tight">{item.value}</dd>
            <dd className="text-sm text-muted-foreground">{item.detail}</dd>
          </Card>
        ))}
      </dl>
    </section>
  );
}
