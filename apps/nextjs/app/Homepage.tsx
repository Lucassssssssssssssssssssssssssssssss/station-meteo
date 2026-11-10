import Image from "next/image";
import backgroundDesktop from "../../../packages/ui/assets/Background-Desktop.png";

export default function Homepage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <Image
        src={backgroundDesktop}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />
      <h1 className="absolute inset-0 z-10 flex items-center justify-center text-5xl font-bold text-white">
        Accueil
      </h1>
    </main>
  );
}
