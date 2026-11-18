import Image from "next/image";
import Header from "../../../packages/ui/src/Header.web";
import WelcomeBanner from "../../../packages/ui/src/WelcomeBanner.web";
import WeatherSummaryCard from "../../../packages/ui/src/WeatherSummaryCard.web";
import ForecastCard from "../../../packages/ui/src/ForecastCard.web";
import InteractiveWeatherMap from "../../../packages/ui/src/InteractiveWeatherMap.web";
import ScrollToTopButton from "../../../packages/ui/src/ScrollToTopButton.web";
import backgroundDesktop from "../../../packages/ui/assets/Background-Desktop.png";

/**
 * Homepage component assembling the web dashboard layout for Next.js.
 */
export default function Homepage() {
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
