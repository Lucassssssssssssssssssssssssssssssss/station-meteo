/**
 * WelcomeBanner component displaying location greeting and status subtitle for web.
 */
export default function WelcomeBanner() {
  return (
    <section className="mx-16 mt-4 flex flex-col gap-1.5 rounded-[18px] border border-white/35 bg-white/10 px-3.5 py-2.5 text-white shadow-[0_8px_24px_rgba(27,92,155,0.12)] backdrop-blur-md" aria-labelledby="welcome-title">
      <p className="text-[11px] font-medium text-white/90">Nevers, France</p>
      <h1 id="welcome-title" className="font-sans text-[32px] font-bold leading-9 tracking-tight">Bonjour Thomas</h1>
      <p className="text-[14px] text-white/90">Voici la météo actuelle.</p>
    </section>
  );
}
