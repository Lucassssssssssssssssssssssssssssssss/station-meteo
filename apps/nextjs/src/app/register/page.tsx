"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { RegisterCard } from "@repo/ui";
import backgroundDesktop from "@repo/ui/assets/Background-Desktop.png";

/**
 * Web registration page rendering the centered sign-up card over the sky background.
 */
export default function RegisterPage() {
  const router = useRouter();

  const handleRegister = () => {
    router.push("/");
  };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10">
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

      {/* Centered registration card */}
      <div className="relative z-10 flex w-full justify-center">
        <RegisterCard
          onSubmit={handleRegister}
          onForgotPassword={() => router.push("/forgot-password")}
        />
      </div>
    </main>
  );
}