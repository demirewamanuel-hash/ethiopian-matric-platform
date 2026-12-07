import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function BookmarksPage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="Bookmarks" description="Topics and questions you saved to revisit." />
      <EmptyState
        title="No bookmarks yet"
        description="Bookmark a topic or question and it will be listed here."
      />
    </div>
  );
}
