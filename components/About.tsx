"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/data";
import { Photo, Reveal, btnFill } from "./ui";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - t0) / 1600, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return (
    <b ref={ref} className="block text-[2.2rem] font-bold leading-none text-violet max-sm:text-[1.8rem]">
      {n}+
    </b>
  );
}

export default function About() {
  const { t } = useLang();

  return (
    <section id="tentang" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-7">
        <Reveal className="grid gap-8 rounded-3xl border border-violet/30 bg-gradient-to-b from-[#141418] to-[#101013] px-7 py-10 shadow-[0_0_60px_rgb(139_124_246/0.06)] md:grid-cols-[240px_1fr] md:gap-12 md:px-14 md:py-12">
          {/* Kartu ID berayun */}
          <div className="flex justify-center">
            <div className="origin-top animate-swing">
              <div className="mx-auto h-20 w-[3px] rounded bg-gradient-to-b from-black to-[#2a2a2a]" />
              <div className="mx-auto -mt-0.5 h-3.5 w-[22px] rounded-b-lg rounded-t-[5px] border-[3px] border-[#444]" />
              <div className="relative -mt-0.5 h-60 w-[180px] overflow-hidden rounded-xl bg-gradient-to-b from-[#4b5563] via-[#1f2937] to-[#0f141b] shadow-[0_20px_40px_rgba(0,0,0,.55)] grayscale contrast-105 transition duration-500 hover:grayscale-0">
                <Photo src={profile.aboutPhoto} alt={`Foto ${profile.shortName}`} tone="gray" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="mb-3.5 text-[2rem] font-bold">
              {t("about.t1")} <span className="text-violet">{t("about.t2")}</span>
            </h2>
            <p className="mb-5 border-l-2 border-violet pl-3 text-[0.92rem] italic text-muted">{t("about.tag")}</p>
            <p className="mb-4 text-[0.95rem] leading-[1.75] text-[#c9c9d1]">{t("about.p1")}</p>
            <p className="mb-4 text-[0.95rem] leading-[1.75] text-[#c9c9d1]">{t("about.p2")}</p>

            <div className="my-8 grid grid-cols-3 gap-5 border-b border-line pb-6">
              {profile.stats.map((s) => (
                <div key={s.key}>
                  <Counter to={s.value} />
                  <span className="mt-2 block text-[0.7rem] uppercase tracking-[0.12em] text-dim">{t(s.key)}</span>
                </div>
              ))}
            </div>

            <a href={profile.cvUrl} className={btnFill}>
              {t("about.cv")} <Download className="size-[15px]" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
