import { notFound } from "next/navigation";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { getUnitContext, getUnitTest } from "@/lib/catalog";

type UnitPracticePageProps = { params: Promise<{ unitId: string }> };

export default async function UnitPracticePage({ params }: UnitPracticePageProps) {
  const { unitId } = await params;
  const context = getUnitContext(unitId);
  if (!context) notFound();

  const { unit, subject } = context;
  const test = getUnitTest(unit.id);

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        breadcrumbs={[
          { label: "Practice & Tests", href: "/practice" },
          { label: subject.name },
          { label: unit.title },
        ]}
        title={test ? test.title : `${unit.title} practice`}
        description="Questions for this unit appear here once they are published."
      />
      <EmptyState
        title="No questions published yet"
        description="Practice questions and answers for this unit have not been added."
      />
    </div>
  );
}
