"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/data";
import { Photo, TikTokIcon, btnFill, btnGhost } from "./ui";

function useTyping(text: string, speed = 38) {
  const [out, setOut] = useState("");
  useEffect(() => {
    setOut("");
    let i = 0;
    const id = setInterval(() => {
      i++;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export default function Hero() {
  const { t } = useLang();
  const typed = useTyping(t("hero.typed"));

  const socials = [
    { href: profile.socials.github, label: "GitHub", icon: <Github className="size-[19px]" /> },
    { href: profile.socials.linkedin, label: "LinkedIn", icon: <Linkedin className="size-[19px]" /> },
    { href: profile.socials.instagram, label: "Instagram", icon: <Instagram className="size-[19px]" /> },
    { href: profile.socials.tiktok, label: "TikTok", icon: <TikTokIcon className="size-[19px]" /> },
  ];

  return (
    <header id="beranda" className="relative flex min-h-screen items-center overflow-hidden">
      {/* Latar aurora */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <i className="absolute -left-40 -top-20 size-[520px] animate-float rounded-full bg-[#0e7c6b] opacity-55 blur-[110px]" />
        <i className="absolute -top-44 left-[35%] h-[460px] w-[560px] animate-float rounded-full bg-[#1e3a8a] opacity-45 blur-[110px] [animation-delay:-6s]" />
        <i className="absolute -right-44 top-[20%] h-[560px] w-[520px] animate-float rounded-full bg-[#7e1d6b] opacity-55 blur-[110px] [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-bg" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1080px] items-center gap-14 px-7 pb-16 pt-28 md:grid-cols-[1.15fr_.85fr] md:pb-0 md:pt-20">
        <div>
          <p className="mb-2.5 text-sm uppercase tracking-[0.22em] text-[#cfcfd6]">{t("hero.hello")}</p>
          <h1 className="text-[clamp(2.2rem,4.6vw,3.3rem)] font-extrabold leading-[1.08] tracking-tight">
            {profile.fullName[0]}
            <br />
            {profile.fullName[1]}
          </h1>
          <p className="mt-4 text-[clamp(1.15rem,2vw,1.5rem)] font-bold text-[#bdbdc6]">
            {t("hero.a")}
            <br />
            <b className="border-b-2 border-teal pb-0.5 text-ink">{profile.role}</b>
          </p>

          <div className="my-6 flex gap-4">
            {socials.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} className="text-muted transition hover:-translate-y-1 hover:text-teal">
                {s.icon}
              </a>
            ))}
          </div>

          <p className="min-h-[3.4em] max-w-[440px] text-[0.98rem] leading-relaxed text-[#cfcfd6]">
            {typed}
            <span className="ml-0.5 animate-blink text-teal">|</span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <a href="#proyek" className={btnFill}>
              {t("hero.btn1")} <ArrowUpRight className="size-[15px]" />
            </a>
            <a href="#kontak" className={btnGhost}>
              {t("hero.btn2")}
            </a>
          </div>
        </div>

        {/* Kartu profil */}
        <div className="group relative mx-auto aspect-[3/4.2] w-full max-w-[330px] overflow-hidden rounded-[22px] bg-[#1a1612] shadow-[0_30px_80px_rgba(0,0,0,.6),0_0_0_1px_rgba(255,255,255,.06)] transition duration-500 hover:-translate-y-1.5 hover:-rotate-[0.6deg] md:mr-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_70%_20%,rgba(255,196,120,.35),transparent_70%),linear-gradient(160deg,#3a2c1e_0%,#1d1712_55%,#0d0b09_100%)]">
            <Photo src={profile.heroPhoto} alt={`Foto ${profile.shortName}`} />
          </div>
          <div className="absolute inset-x-0 top-6 z-10 text-center">
            <h3 className="text-[1.65rem] font-bold text-white/90 [text-shadow:0_2px_20px_rgba(0,0,0,.6)]">{profile.shortName}</h3>
            <p className="mt-0.5 text-xs text-white/55">{profile.role}</p>
          </div>
          <div className="absolute inset-x-3 bottom-3 z-10 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#0a0a0c]/70 px-3 py-2.5 backdrop-blur-md">
            <div className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal to-violet text-xs font-bold text-bg">
              {profile.initials}
            </div>
            <div className="flex-1 leading-tight">
              <b className="block text-xs font-semibold">{profile.username}</b>
              <small className="flex items-center gap-1 text-[0.68rem] text-muted">
                <span className="size-1.5 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                Online
              </small>
            </div>
            <a href="#kontak" className="rounded-full bg-white/10 px-3 py-[7px] text-[0.72rem] font-semibold transition hover:bg-teal hover:text-[#04201c]">
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
