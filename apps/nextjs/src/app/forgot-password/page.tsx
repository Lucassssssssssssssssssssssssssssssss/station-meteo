import Image from "next/image";
import { ForgotPasswordForm } from "@repo/ui";
import backgroundDesktop from "@repo/ui/assets/Background-Desktop.png";

/**
 * Forgot password route page assembling the background layout and form component.
 */
export default function ForgotPasswordPage() {
  return (
    <main className="relative flex min-h-screen w-full items-center justify-center p-4">
      {/* Background landscape image */}
      <Image
        src={backgroundDesktop}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />

      {/* Reusable Form Component */}
      <div className="relative z-10">
        <ForgotPasswordForm />
      </div>
    </main>
  );
}
