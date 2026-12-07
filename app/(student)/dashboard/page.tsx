import { CourseLinkCard } from "@/components/courses/course-link-card";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { getSubjectsForGrade, getUnitsForSubject, grades } from "@/lib/catalog";
import { formatCount } from "@/lib/format";
import { progressSummary } from "@/lib/progress";

export default function DashboardPage() {
  const [currentGrade] = grades;
  const subjects = getSubjectsForGrade(currentGrade.slug);
  const topicPercent =
    progressSummary.topicsTotal === 0
      ? 0
      : (progressSummary.topicsCompleted / progressSummary.topicsTotal) * 100;

  return (
    <div className="flex flex-col gap-10">
      <PageHeader
        title="Dashboard"
        description={`Your progress across ${currentGrade.label}.`}
      />

      <Card className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Topics completed</h2>
          <ProgressBar
            value={topicPercent}
            label={`Topics completed: ${progressSummary.topicsCompleted} of ${progressSummary.topicsTotal}`}
          />
          <p className="text-sm text-muted-foreground">
            {progressSummary.topicsCompleted} of {progressSummary.topicsTotal} topics
          </p>
        </div>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-muted-foreground">Tests taken</dt>
            <dd className="text-xl font-semibold">{progressSummary.testsTaken}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-sm text-muted-foreground">Average score</dt>
            <dd className="text-xl font-semibold">
              {progressSummary.averageScore === null ? "No tests yet" : `${progressSummary.averageScore}%`}
            </dd>
          </div>
        </dl>
      </Card>

      <section aria-labelledby="subjects-heading" className="flex flex-col gap-4">
        <h2 id="subjects-heading" className="text-xl font-semibold tracking-tight">
          Subjects
        </h2>
        {subjects.length === 0 ? (
          <p className="text-muted-foreground">No subjects are published for this grade yet.</p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {subjects.map((subject) => (
              <li key={subject.slug}>
                <CourseLinkCard
                  href={`/courses/${currentGrade.slug}/${subject.slug}`}
                  title={subject.name}
                  meta={formatCount(getUnitsForSubject(subject.slug).length, "unit")}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
