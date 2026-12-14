# Portofolio — Achmad Anang Firmansyah

Dibangun dengan **Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + TypeScript**.

## Menjalankan

Butuh [Node.js](https://nodejs.org) versi 20 atau lebih baru.

```bash
npm install      # sekali saja, mengunduh dependency
npm run dev      # buka http://localhost:3000
```

Build untuk produksi:

```bash
npm run build
npm start
```

## Struktur

```
app/
  layout.tsx       # font, metadata, provider bahasa
  page.tsx         # menyusun semua section
  globals.css      # warna tema (@theme) & animasi
components/
  Navbar.tsx  Hero.tsx  About.tsx  TechStack.tsx
  Projects.tsx  Contact.tsx  Footer.tsx  BackToTop.tsx
  ui.tsx           # Reveal, SectionTitle, Photo, tombol
lib/
  data.ts          # ⭐ SEMUA ISI WEB: profil, tools, proyek, teks ID/EN
  i18n.tsx         # pengganti bahasa ID/EN
public/assets/     # foto Anda
```

## Mengubah isi

Hampir semua perubahan cukup di **`lib/data.ts`**:

- `profile` → nama, role, email, WhatsApp, link sosial media, link CV, angka statistik
- `tools` → daftar Tech Stack (ikon dari [lucide.dev](https://lucide.dev/icons))
- `projects` → daftar proyek; isi `image: "/assets/proyek1.jpg"` untuk memakai screenshot
- `dict` → semua teks bahasa Indonesia (`id`) dan Inggris (`en`)

Warna tema ada di `app/globals.css` bagian `@theme` (`--color-teal`, `--color-violet`, `--color-pink`).

## Foto

Simpan di `public/assets/`:
- `foto-hero.jpg` — kartu profil di hero (potret ±3:4)
- `foto-about.jpg` — kartu ID berayun di bagian Tentang

Selama file belum ada, siluet akan ditampilkan.

## Formulir kontak

Saat ini masih demo (tidak mengirim email). Untuk mengaktifkan, kirim data form
ke API route (`app/api/contact/route.ts`) dengan layanan seperti Resend, atau ke Formspree.

## Deploy

Push ke GitHub, lalu import repo di [vercel.com](https://vercel.com) — tanpa pengaturan tambahan.
