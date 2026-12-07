import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { progressSummary } from "@/lib/progress";

export default function ProgressPage() {
  const topicPercent =
    progressSummary.topicsTotal === 0
      ? 0
      : (progressSummary.topicsCompleted / progressSummary.topicsTotal) * 100;

  return (
    <div className="flex flex-col gap-10">
      <PageHeader title="My Progress" description="How far you have come through the topics and tests." />

      <Card className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Topics</h2>
        <ProgressBar
          value={topicPercent}
          label={`Topics completed: ${progressSummary.topicsCompleted} of ${progressSummary.topicsTotal}`}
        />
        <p className="text-sm text-muted-foreground">
          {progressSummary.topicsCompleted} of {progressSummary.topicsTotal} topics completed
        </p>
      </Card>

      <section id="test-history" aria-labelledby="test-history-heading" className="flex flex-col gap-4">
        <h2 id="test-history-heading" className="text-xl font-semibold tracking-tight">
          Test history
        </h2>
        <EmptyState
          title="No tests taken yet"
          description="Your scores will appear here after you complete a test."
        />
      </section>
    </div>
  );
}
