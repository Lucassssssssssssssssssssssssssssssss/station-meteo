import Image from "next/image";
import backgroundDesktop from "../../../packages/ui/assets/Background-Desktop.png";

export default function Home() {
  return (
    <main className="weather-background" aria-label="Station météo">
      <Image
        src={backgroundDesktop}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />
    </main>
  );
}
