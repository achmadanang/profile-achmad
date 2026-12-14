"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MessageCircle, Send, User } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

export default function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);

  // Formulir demo: belum terhubung ke server/email.
  // Untuk mengaktifkan, kirim data ke API route (app/api/contact/route.ts) atau layanan seperti Formspree/Resend.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  }

  const field = "flex items-center gap-2.5 border-b border-line transition-colors focus-within:border-pink mb-[18px]";
  const input = "flex-1 bg-transparent py-3 text-[0.86rem] text-ink outline-none placeholder:text-[#5a5a64]";

  return (
    <section id="kontak" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1080px] px-7">
        <SectionTitle a={t("ct.t1")} b={t("ct.t2")} sub={t("ct.sub")} />

        <Reveal className="mx-auto grid max-w-[820px] overflow-hidden rounded-[20px] border border-pink/35 bg-[#111114] shadow-[0_0_70px_rgb(244_63_110/0.07)] md:grid-cols-[.85fr_1.15fr]">
          <div className="flex flex-col gap-3.5 border-b border-line bg-[#141417] px-6 py-8 md:border-b-0 md:border-r">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wider text-pink">
              <span className="size-[9px] animate-ping-soft rounded-full bg-pink" />
              SYSTEM STATUS: ONLINE
            </div>
            <ContactInfo href={`mailto:${profile.email}`} icon={<Mail className="size-[18px]" />} label="Email Me" value={profile.email} />
            <ContactInfo href={profile.whatsappLink} icon={<MessageCircle className="size-[18px]" />} label="Chat WhatsApp" value={profile.whatsapp} external />
            <div className="mt-auto pt-6 font-mono text-[0.65rem] tracking-widest text-[#3f3f47]">// ESTABLISHING UPLINK...</div>
          </div>

          <form onSubmit={onSubmit} className="px-7 py-8">
            <h3 className="mb-6 flex items-center gap-2.5 font-bold tracking-wide">
              <Send className="size-[17px] text-pink" />
              {t("ct.form")}
            </h3>
            <label className={field}>
              <User className="size-[15px] text-dim" />
              <input required name="name" placeholder={t("ct.name")} className={input} />
            </label>
            <label className={field}>
              <Mail className="size-[15px] text-dim" />
              <input required type="email" name="email" placeholder={t("ct.email")} className={input} />
            </label>
            <textarea
              required
              name="message"
              placeholder={t("ct.msg")}
              className="mb-[18px] min-h-24 w-full resize-y rounded-[10px] border border-line bg-[#18181c] p-3 text-[0.86rem] outline-none transition-colors placeholder:text-[#5a5a64] focus:border-pink"
            />
            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-pink p-3.5 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#ff5a85] hover:shadow-[0_10px_30px_rgb(244_63_110/0.35)]"
            >
              {t("ct.send")} <ArrowUpRight className="size-[15px]" />
            </button>
            <p className="mt-3 min-h-4 font-mono text-[0.8rem] text-teal">{sent && t("ct.sent")}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function ContactInfo({
  href,
  icon,
  label,
  value,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex items-center gap-3.5 rounded-xl border border-line bg-[#1b1b1f] p-3.5 transition-colors hover:border-teal"
    >
      <div className="grid size-[38px] place-items-center rounded-[10px] bg-[#202026] text-teal">{icon}</div>
      <div>
        <small className="block text-[0.6rem] uppercase tracking-[0.1em] text-dim">{label}</small>
        <b className="text-[0.82rem] font-semibold">{value}</b>
      </div>
    </a>
  );
}
