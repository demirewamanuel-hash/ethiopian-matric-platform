import Link from "next/link";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { resolveTopicPath } from "@/lib/catalog";

type TopicPageProps = {
  params: Promise<{ gradeSlug: string; subjectSlug: string; unitId: string; topicId: string }>;
};

export default async function TopicPage({ params }: TopicPageProps) {
  const { gradeSlug, subjectSlug, unitId, topicId } = await params;
  const path = resolveTopicPath(gradeSlug, subjectSlug, unitId, topicId);
  if (!path) notFound();

  const { grade, subject, unit, topic, previous, next } = path;
  const unitPath = `/courses/${grade.slug}/${subject.slug}/units/${unit.id}`;
  const topicPath = (topicItem: { id: string }) => `${unitPath}/topics/${topicItem.id}`;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        breadcrumbs={[
          { label: "My Courses", href: "/courses" },
          { label: grade.label, href: `/courses/${grade.slug}` },
          { label: subject.name, href: `/courses/${grade.slug}/${subject.slug}` },
          { label: unit.title, href: unitPath },
          { label: topic.title },
        ]}
        title={topic.title}
      />

      <EmptyState
        title="Notes not published yet"
        description="Study notes for this topic will appear here once the content is published."
      />

      <nav aria-label="Topic navigation" className="flex flex-wrap justify-between gap-3">
        {previous ? (
          <Link href={topicPath(previous)} className={buttonVariants({ variant: "outline" })}>
            Previous: {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={topicPath(next)} className={buttonVariants({ variant: "outline" })}>
            Next: {next.title}
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
