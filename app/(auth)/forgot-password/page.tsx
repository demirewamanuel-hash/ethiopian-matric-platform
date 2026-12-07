import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";

export default function ForgotPasswordPage() {
  return (
    <AuthForm
      title="Reset your password"
      description="Enter the email address on your account and we will send a reset link."
      fields={[{ id: "email", label: "Email", type: "email", autoComplete: "email" }]}
      submitLabel="Send reset link"
      footer={
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to log in
        </Link>
      }
    />
  );
}
