"use client";

import { useLang } from "@/lib/i18n";
import { profile } from "@/lib/data";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line py-8 text-center text-[0.8rem] text-dim">
      © {new Date().getFullYear()} {profile.fullName.join(" ")}. {t("ft")}
    </footer>
  );
}
