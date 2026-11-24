"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { LoginCard } from "@repo/ui";
import backgroundDesktop from "@repo/ui/assets/Background-Desktop.png";

/**
 * Web authentication page rendering the centered login card over the sky background.
 */
export default function LoginPage() {
  const router = useRouter();

  const handleLogin = () => {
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

      {/* Centered login card */}
      <div className="relative z-10 flex w-full justify-center">
        <LoginCard
          onSubmit={handleLogin}
          onForgotPassword={() => router.push("/forgot-password")}
          onRegister={() => router.push("/register")}
        />
      </div>
    </main>
  );
}