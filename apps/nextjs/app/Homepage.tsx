import Image from "next/image";
import Header from "../../../packages/ui/src/Header.web";
import WelcomeBanner from "../../../packages/ui/src/WelcomeBanner.web";
import WeatherSummaryCard from "../../../packages/ui/src/WeatherSummaryCard.web";
import ForecastCard from "../../../packages/ui/src/ForecastCard.web";
import InteractiveWeatherMap from "../../../packages/ui/src/InteractiveWeatherMap.web";
import backgroundDesktop from "../../../packages/ui/assets/Background-Desktop.png";

export default function Homepage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <Image
        src={backgroundDesktop}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden="true"
      />
      <div className="relative z-10 flex min-h-screen flex-col gap-7.5 pb-10">
        <Header />
        <WelcomeBanner />
        <section className="weather-dashboard">
          <WeatherSummaryCard />
          <InteractiveWeatherMap />
        </section>
        <ForecastCard />
      </div>
    </main>
  );
}
