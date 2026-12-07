import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageHeader title="Terms of use" />
      <EmptyState
        title="Terms pending review"
        description="The terms that govern use of Matric Prep will be published here before launch."
      />
    </div>
  );
}
