"use client";

import { ChevronDown, CloudSun, UserRound } from "lucide-react";
import { useState } from "react";

const navigationItems = ["Accueil", "Visualisation", "Stations", "Produits", "Paramètres"];

export default function Header() {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="header-glass-shadow sticky top-0 z-50 mx-0 mt-0 flex min-h-20 w-full items-center rounded-b-[20px] border border-white/60 bg-white/70 px-7.5 backdrop-blur-md">
      {/* Brand logo and application title */}
      <a href="#home" className="flex min-w-32.5 items-center text-[16px] font-bold text-[#163758]">
        <span className="mr-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1768e5] text-[#d8ecff]"><CloudSun size={24} strokeWidth={2.2} /></span>
        Météo
      </a>

      {/* Centered navigation bar (desktop view) */}
      <nav className="absolute left-1/2 mx-3 hidden -translate-x-1/2 items-center gap-1 rounded-[22px] border border-white/85 bg-[#e0efff]/75 p-1.5 md:flex" aria-label="Navigation principale">
        {navigationItems.map((item, index) => (
          <a key={item} href={index === 0 ? "#home" : `#${item.toLowerCase()}`} className={index === 0 ? "rounded-[18px] bg-white px-4.5 py-2.5 text-[14px] font-bold text-[#1768e5] shadow-[0_3px_8px_rgba(92,142,197,0.14)]" : "rounded-[18px] px-4.5 py-2.5 text-[14px] text-[#5480ae] transition hover:bg-white/70"}>
            {item}
          </a>
        ))}
      </nav>

      {/* User profile trigger */}
      <div className="relative ml-auto flex items-center gap-2 rounded-[22px] border border-white/85 bg-[#e0efff]/75 px-3 py-1.5 text-[#17233b]">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#e89d89] text-white"><UserRound size={19} strokeWidth={2} /></span>
        <span className="text-[16px] font-semibold">Thomas</span>
        <button type="button" className="cursor-pointer rounded-full p-1 text-[#4da8ed] transition hover:bg-white/60" aria-label="Afficher le menu du profil" aria-expanded={profileOpen} onClick={() => setProfileOpen((open) => !open)}>
          <ChevronDown size={21} strokeWidth={2.5} />
        </button>
        {/* Dropdown menu */}
        {profileOpen && <div className="absolute right-0 top-full z-30 mt-2 min-w-36 rounded-2xl border border-white/80 bg-white/85 p-2 text-sm text-[#17233b] shadow-lg backdrop-blur-md"><button type="button" className="w-full rounded-xl px-3 py-2 text-left hover:bg-[#e0efff]">Mon profil</button></div>}
      </div>
    </header>
  );
}
