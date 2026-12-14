"use client";

import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { profile, type DictKey } from "@/lib/data";

const links: { id: string; key: DictKey }[] = [
  { id: "beranda", key: "nav.home" },
  { id: "tentang", key: "nav.about" },
  { id: "proyek", key: "nav.projects" },
  { id: "kontak", key: "nav.contact" },
];

export default function Navbar() {
  const { lang, toggle, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("beranda");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      let cur = "beranda";
      for (const l of links) {
        const el = document.getElementById(l.id);
        if (el && y >= el.offsetTop - 200) cur = l.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/5 bg-[#08080a]/85 backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1080px] items-center justify-between px-7">
        <a href="#beranda" className="text-xl font-extrabold tracking-tight">
          {profile.firstName}
          <span className="text-teal">.</span>
        </a>

        <div
          className={`fixed inset-x-0 top-[68px] flex flex-col gap-6 bg-[#08080a]/95 p-7 text-sm text-muted transition-transform duration-300 md:static md:flex-row md:items-center md:gap-8 md:bg-transparent md:p-0 ${
            open ? "translate-y-0" : "-translate-y-[130%] md:translate-y-0"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              className={`relative transition-colors hover:text-ink ${
                active === l.id
                  ? "text-teal md:after:absolute md:after:-bottom-2 md:after:left-1/2 md:after:size-1 md:after:-translate-x-1/2 md:after:rounded-full md:after:bg-teal"
                  : ""
              }`}
            >
              {t(l.key)}
            </a>
          ))}
          <button
            onClick={toggle}
            aria-label="Ganti bahasa"
            className="flex cursor-pointer items-center gap-1.5 text-[0.85rem] hover:text-ink md:border-l md:border-line md:pl-6"
          >
            <Globe className="size-[15px]" />
            {lang.toUpperCase()}
          </button>
        </div>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
}
