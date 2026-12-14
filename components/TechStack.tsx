"use client";

import { useLang } from "@/lib/i18n";
import { tools } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

export default function TechStack() {
  const { t } = useLang();

  return (
    <section id="stack" className="pb-20 pt-4 md:pb-28">
      <div className="mx-auto max-w-[1080px] px-7">
        <SectionTitle a={t("stack.title")} bar />
        <Reveal className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {tools.map(({ name, label, icon: Icon, color }) => (
            <div
              key={name}
              style={{ "--c": color } as React.CSSProperties}
              className="rounded-[14px] border border-line bg-bg2 px-2 pb-4 pt-5 text-center transition duration-300 hover:-translate-y-1.5 hover:border-[var(--c)] hover:shadow-[0_10px_30px_-10px_var(--c)]"
            >
              <div className="mx-auto mb-2.5 grid size-[38px] place-items-center rounded-[10px] bg-[color-mix(in_srgb,var(--c)_12%,transparent)] text-[var(--c)]">
                <Icon className="size-[19px]" />
              </div>
              <b className="block text-[0.82rem] font-semibold">{name}</b>
              <small className="text-[0.58rem] uppercase tracking-[0.1em] text-dim">{label}</small>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
