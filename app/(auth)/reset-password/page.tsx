import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function ResetPasswordPage() {
  return (
    <AuthForm
      title="Choose a new password"
      description="Enter a new password for your account."
      fields={[
        { id: "password", label: "New password", type: "password", autoComplete: "new-password" },
        {
          id: "confirm-password",
          label: "Confirm new password",
          type: "password",
          autoComplete: "new-password",
        },
      ]}
      submitLabel="Save new password"
      footer={
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to log in
        </Link>
      }
    />
  );
}
