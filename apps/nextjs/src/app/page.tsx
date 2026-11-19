import Image from "next/image";
import {
  Header,
  WelcomeBanner,
  WeatherSummaryCard,
  ForecastCard,
  InteractiveWeatherMap,
  ScrollToTopButton,
} from "@repo/ui";
import backgroundDesktop from "@repo/ui/assets/Background-Desktop.png";

/**
 * Root entry page assembling the web weather dashboard layout.
 */
export default function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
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
      {/* Dashboard content overlay */}
      <div className="relative z-10 flex min-h-screen flex-col gap-7.5 pb-10">
        <Header />
        <WelcomeBanner />
        {/* Weather summary and interactive map grid */}
        <section className="weather-dashboard">
          <WeatherSummaryCard />
          <InteractiveWeatherMap />
        </section>
        <ForecastCard />
      </div>
      {/* Floating back-to-top button */}
      <ScrollToTopButton />
    </main>
  );
}