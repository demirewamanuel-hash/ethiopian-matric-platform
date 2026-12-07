import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { getMixedTest } from "@/lib/catalog";

export default function MixedTestPage() {
  const test = getMixedTest();

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        breadcrumbs={[{ label: "Practice & Tests", href: "/practice" }, { label: "Mixed test" }]}
        title={test ? test.title : "Mixed test"}
        description="A test drawn from several units. Questions appear here once they are published."
      />
      <EmptyState
        title="No questions published yet"
        description="The mixed test will be available after questions are added."
      />
    </div>
  );
}
