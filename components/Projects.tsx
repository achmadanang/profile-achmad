"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { projects, type Project } from "@/lib/data";
import { Reveal, SectionTitle, btnGhost } from "./ui";

const sizeClass = {
  big: "col-span-2 md:col-span-1 md:row-span-2",
  tall: "md:row-span-2",
  wide: "col-span-2",
  small: "",
};

const descClamp = {
  big: "line-clamp-3",
  tall: "line-clamp-3",
  wide: "line-clamp-2",
  small: "line-clamp-2",
};

function renderDetailText(text: string) {
  return text.split("\n").map((line, i) => {
    const m = line.match(/^(Back-end:|Front-end:)(.*)$/);
    return (
      <span key={i} className="block">
        {m ? (
          <>
            <strong className="font-bold text-ink">{m[1]}</strong>
            {m[2]}
          </>
        ) : (
          line
        )}
      </span>
    );
  });
}

function GroupLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="whitespace-nowrap text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-dim">{children}</span>
      <div className="h-px flex-1 bg-line" />
    </div>
  );
}

export default function Projects() {
  const { lang, t } = useLang();
  const [active, setActive] = useState<Project | null>(null);
  const codingProjects = projects.filter((p) => p.category === "coding");
  const designProjects = projects.filter((p) => p.category === "design");

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="proyek" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-7">
        <SectionTitle a={t("proj.t1")} b={t("proj.t2")} sub={t("proj.sub")} />

        <GroupLabel>{t("proj.coding")}</GroupLabel>
        <Reveal className="grid auto-rows-[190px] grid-cols-2 gap-3.5 [grid-auto-flow:dense] md:grid-cols-[2fr_1fr_1fr] md:auto-rows-[200px]">
          {codingProjects.map((p) => (
            <div key={p.en.title} className={`group relative cursor-pointer overflow-hidden rounded-[18px] bg-[#1a1a1f] ${sizeClass[p.size]}`}>
              <div
                className="absolute inset-0 scale-[1.02] transition duration-700 group-hover:scale-[1.07]"
                style={{ background: p.image ? `url('${p.image}') center/cover` : p.gradient }}
              >
                {!p.image && (
                  <>
                    <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]" />
                    <p.icon className="absolute right-4 top-4 size-16 text-white/25 transition duration-500 group-hover:scale-110 group-hover:text-white/35" strokeWidth={1.5} />
                  </>
                )}
              </div>

              <div className="absolute inset-0 flex translate-y-3 flex-col justify-end bg-gradient-to-t from-black/95 via-black/85 via-45% to-black/40 p-4 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <h3 className="line-clamp-2 text-lg font-bold">{p[lang].title}</h3>
                <p className={`mb-2 mt-1 text-[0.8rem] leading-normal text-[#c7c7cf] ${descClamp[p.size]}`}>{p[lang].desc}</p>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span key={tag} className="rounded-[5px] bg-teal/15 px-2 py-0.5 text-[0.62rem] font-semibold text-teal">
                      {tag}
                    </span>
                  ))}
                </div>
                <button onClick={() => setActive(p)} className="inline-flex items-center gap-1 text-[0.8rem] text-teal">
                  {t("proj.view")} <ArrowUpRight className="size-[13px]" />
                </button>
              </div>
            </div>
          ))}
        </Reveal>

        <div className="mt-14">
          <GroupLabel>{t("proj.design")}</GroupLabel>
          <Reveal className="grid auto-rows-[190px] grid-cols-2 gap-3.5 md:grid-cols-3 md:auto-rows-[200px]">
            {designProjects.map((p) => (
              <div key={p.en.title} className={`group relative cursor-pointer overflow-hidden rounded-[18px] bg-[#1a1a1f] ${sizeClass[p.size]}`}>
                <div
                  className="absolute inset-0 scale-[1.02] transition duration-700 group-hover:scale-[1.07]"
                  style={{ background: p.image ? `url('${p.image}') center/cover` : p.gradient }}
                >
                  {!p.image && (
                    <>
                      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]" />
                      <p.icon className="absolute right-4 top-4 size-16 text-white/25 transition duration-500 group-hover:scale-110 group-hover:text-white/35" strokeWidth={1.5} />
                    </>
                  )}
                </div>

                <div className="absolute inset-0 flex translate-y-3 flex-col justify-end bg-gradient-to-t from-black/95 via-black/85 via-45% to-black/40 p-4 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <h3 className="line-clamp-2 text-lg font-bold">{p[lang].title}</h3>
                  <p className={`mb-2 mt-1 text-[0.8rem] leading-normal text-[#c7c7cf] ${descClamp[p.size]}`}>{p[lang].desc}</p>
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <span key={tag} className="rounded-[5px] bg-teal/15 px-2 py-0.5 text-[0.62rem] font-semibold text-teal">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button onClick={() => setActive(p)} className="inline-flex items-center gap-1 text-[0.8rem] text-teal">
                    {t("proj.view")} <ArrowUpRight className="size-[13px]" />
                  </button>
                </div>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="mt-10 text-center">
          <a href="#" className={btnGhost}>
            {t("proj.all")}
          </a>
        </Reveal>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActive(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-[560px] overflow-y-auto rounded-[18px] border border-line bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="relative h-48 sm:h-64"
              style={{ background: active.image ? `url('${active.image}') center/cover` : active.gradient }}
            >
              {!active.image && <active.icon className="absolute right-5 top-5 size-16 text-white/25" strokeWidth={1.5} />}
              <button
                onClick={() => setActive(null)}
                className="absolute right-3 top-3 rounded-full bg-black/60 p-1.5 text-white hover:bg-black/80"
                aria-label={t("proj.close")}
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold">{active[lang].title}</h3>
              <div className="mb-4 mt-2.5 flex flex-wrap gap-1.5">
                {active.tags.map((tag) => (
                  <span key={tag} className="rounded-[5px] bg-teal/15 px-2 py-0.5 text-[0.7rem] font-semibold text-teal">
                    {tag}
                  </span>
                ))}
              </div>

              {active[lang].detail ? (
                <div className="space-y-4 border-t border-line pt-4">
                  {active[lang].detail!.map((d) => (
                    <div key={d.label}>
                      <p className="text-[0.72rem] font-semibold uppercase tracking-wide text-teal">{d.label}</p>
                      <p className="mt-1 text-[0.88rem] leading-relaxed text-[#c7c7cf]">{renderDetailText(d.text)}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="border-t border-line pt-4 text-[0.92rem] leading-relaxed text-[#c7c7cf]">{active[lang].desc}</p>
              )}

              {active.link.includes("github.com") ? (
                <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-black/25 px-3 py-1.5 text-[0.78rem] text-dim">
                  <Lock className="size-3.5" /> {t("proj.private")}
                </div>
              ) : active.link !== "#" ? (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-teal/15 px-3 py-1.5 text-[0.78rem] font-semibold text-teal hover:bg-teal/25"
                >
                  {t("proj.view")} <ArrowUpRight className="size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
