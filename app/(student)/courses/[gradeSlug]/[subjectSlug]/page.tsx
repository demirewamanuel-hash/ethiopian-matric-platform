import { notFound } from "next/navigation";
import { CourseLinkCard } from "@/components/courses/course-link-card";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { getTopicsForUnit, getUnitsForSubject, resolveSubjectPath } from "@/lib/catalog";
import { formatCount } from "@/lib/format";

type SubjectPageProps = { params: Promise<{ gradeSlug: string; subjectSlug: string }> };

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { gradeSlug, subjectSlug } = await params;
  const path = resolveSubjectPath(gradeSlug, subjectSlug);
  if (!path) notFound();

  const { grade, subject } = path;
  const units = getUnitsForSubject(subject.slug);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        breadcrumbs={[
          { label: "My Courses", href: "/courses" },
          { label: grade.label, href: `/courses/${grade.slug}` },
          { label: subject.name },
        ]}
        title={subject.name}
        description="Units for this subject, in study order."
      />
      {units.length === 0 ? (
        <EmptyState title="No units yet" description="Units for this subject have not been published." />
      ) : (
        <ul className="grid gap-4">
          {units.map((unit) => (
            <li key={unit.id}>
              <CourseLinkCard
                href={`/courses/${grade.slug}/${subject.slug}/units/${unit.id}`}
                title={unit.title}
                meta={formatCount(getTopicsForUnit(unit.id).length, "topic")}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
