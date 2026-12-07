import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title="My Profile" description="Your name, grade, and contact details." />
      <EmptyState
        title="Profile not connected yet"
        description="Profile details appear here once sign-in is connected."
      />
    </div>
  );
}
