import type { Metadata } from "next";
import "@fontsource-variable/outfit";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: `${profile.shortName} | ${profile.role}`,
  description: `Portofolio ${profile.fullName.join(" ")} — ${profile.role}.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-sans">
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
