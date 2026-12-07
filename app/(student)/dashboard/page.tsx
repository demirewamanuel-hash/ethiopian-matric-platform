import { CourseLinkCard } from "@/components/courses/course-link-card";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { EmptyState } from "@/components/layout/empty-state";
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
        title="Welcome back"
        description={`${currentGrade.label} is your selected grade. Your name appears here once sign-in is connected.`}
      />

      <section aria-labelledby="overall-progress-heading">
        <Card className="flex flex-col gap-6">
          <h2 id="overall-progress-heading" className="text-lg font-semibold">
            Overall learning progress
          </h2>
          <div className="flex flex-col gap-2">
            <ProgressBar
              value={topicPercent}
              label={`Topics completed: ${progressSummary.topicsCompleted} of ${progressSummary.topicsTotal}`}
            />
            <p className="text-sm text-muted-foreground">
              {progressSummary.topicsCompleted} of {progressSummary.topicsTotal} topics completed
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
                {progressSummary.averageScore === null
                  ? "No tests yet"
                  : `${progressSummary.averageScore}%`}
              </dd>
            </div>
          </dl>
        </Card>
      </section>

      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="continue-learning-heading" className="flex flex-col gap-4">
          <h2 id="continue-learning-heading" className="text-xl font-semibold tracking-tight">
            Continue learning
          </h2>
          <EmptyState
            title="No topic in progress"
            description="Open a subject and start a topic. Your place is saved here."
          />
        </section>

        <section aria-labelledby="recommended-revision-heading" className="flex flex-col gap-4">
          <h2 id="recommended-revision-heading" className="text-xl font-semibold tracking-tight">
            Recommended revision
          </h2>
          <EmptyState
            title="No recommendations yet"
            description="Revision suggestions appear after you finish a test, based on your answers."
          />
        </section>
      </div>

      <section aria-labelledby="my-courses-heading" className="flex flex-col gap-4">
        <h2 id="my-courses-heading" className="text-xl font-semibold tracking-tight">
          My courses
        </h2>
        {subjects.length === 0 ? (
          <EmptyState
            title="No subjects published yet"
            description="Subjects appear here once the content team publishes them for this grade."
          />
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

      <section aria-labelledby="recent-tests-heading" className="flex flex-col gap-4">
        <h2 id="recent-tests-heading" className="text-xl font-semibold tracking-tight">
          Recent tests
        </h2>
        <EmptyState
          title="No tests taken yet"
          description="Tests you finish appear here with your score."
        />
      </section>

      <QuickActions />
    </div>
  );
}
