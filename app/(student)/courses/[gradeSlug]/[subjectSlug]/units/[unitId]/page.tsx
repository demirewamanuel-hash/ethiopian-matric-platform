import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseLinkCard } from "@/components/courses/course-link-card";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getTopicsForUnit, resolveUnitPath } from "@/lib/catalog";

type UnitPageProps = {
  params: Promise<{ gradeSlug: string; subjectSlug: string; unitId: string }>;
};

export default async function UnitPage({ params }: UnitPageProps) {
  const { gradeSlug, subjectSlug, unitId } = await params;
  const path = resolveUnitPath(gradeSlug, subjectSlug, unitId);
  if (!path) notFound();

  const { grade, subject, unit } = path;
  const topics = getTopicsForUnit(unit.id);
  const coursePath = `/courses/${grade.slug}/${subject.slug}/units/${unit.id}`;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        breadcrumbs={[
          { label: "My Courses", href: "/courses" },
          { label: grade.label, href: `/courses/${grade.slug}` },
          { label: subject.name, href: `/courses/${grade.slug}/${subject.slug}` },
          { label: unit.title },
        ]}
        title={unit.title}
        description="Topics in this unit, in study order."
        actions={
          <Link href={`/practice/units/${unit.id}`} className={buttonVariants({ variant: "outline" })}>
            Practice this unit
          </Link>
        }
      />
      {topics.length === 0 ? (
        <EmptyState title="No topics yet" description="Topics for this unit have not been published." />
      ) : (
        <ul className="grid gap-4">
          {topics.map((topic) => (
            <li key={topic.id}>
              <CourseLinkCard href={`${coursePath}/topics/${topic.id}`} title={topic.title} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
