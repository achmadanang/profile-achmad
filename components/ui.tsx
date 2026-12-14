"use client";

import { useEffect, useRef, useState } from "react";

/** Membungkus elemen agar muncul (fade + naik) saat masuk layar. */
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

/** Judul section: "Kata1 <span berwarna>Kata2</span>" + subjudul / garis. */
export function SectionTitle({
  a,
  b,
  sub,
  accent = "teal",
  bar = false,
}: {
  a: string;
  b?: string;
  sub?: string;
  accent?: "teal" | "violet";
  bar?: boolean;
}) {
  return (
    <Reveal className="mb-12 text-center">
      <h2 className="text-[clamp(1.8rem,3.2vw,2.3rem)] font-bold tracking-tight">
        {a} {b && <span className={accent === "teal" ? "text-teal" : "text-violet"}>{b}</span>}
      </h2>
      {sub && <p className="mt-2 text-[0.95rem] text-muted">{sub}</p>}
      {bar && <div className="mx-auto mt-3 h-[3px] w-14 rounded bg-violet" />}
    </Reveal>
  );
}

/** Foto dengan cadangan siluet bila file belum ada. */
export function Photo({
  src,
  alt,
  tone = "warm",
}: {
  src: string;
  alt: string;
  tone?: "warm" | "gray";
}) {
  // Tampilkan siluet dulu; ganti ke foto hanya jika file berhasil dimuat.
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const im = new Image();
    im.onload = () => setOk(true);
    im.onerror = () => setOk(false);
    im.src = src;
  }, [src]);

  const head = tone === "warm" ? "#5a4636" : "#6b7280";
  const body = tone === "warm" ? "#4a3a2c" : "#4b5563";

  if (ok) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    );
  }
  return (
    <svg viewBox="0 0 200 230" className="absolute bottom-0 left-1/2 w-[80%] -translate-x-1/2 opacity-90" aria-hidden>
      <circle cx="100" cy="70" r="38" fill={head} />
      <path d="M20 230c0-55 36-95 80-95s80 40 80 95z" fill={body} />
    </svg>
  );
}

/** Ikon TikTok (tidak tersedia di lucide). */
export function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 12a4 4 0 1 0 4 4V2a5 5 0 0 0 5 5" />
    </svg>
  );
}

export const btnBase =
  "inline-flex items-center gap-2 rounded-full border px-[22px] py-3 text-[0.88rem] font-semibold transition-all duration-300";
export const btnFill = `${btnBase} border-teal/25 bg-teal-d text-[#e6fffb] hover:bg-teal hover:text-[#04201c] hover:shadow-[0_8px_30px_rgb(45_212_191/0.3)]`;
export const btnGhost = `${btnBase} border-[#3a3a42] text-[#d7d7de] hover:border-ink hover:text-ink`;
