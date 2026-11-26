# Vissora

Gunakan Node.js 24. Jalankan `node -v` di direktori proyek dan pastikan versinya `v24.x.x`.

```sh
npm install
npm run dev
```

## Supabase

Isi `SUPABASE_URL` dan `SUPABASE_PUBLISHABLE_KEY` di `.env` dengan Project URL dan publishable key dari dialog **Connect** di Supabase. Gunakan `.env.example` sebagai acuan jika file belum tersedia. Next.js memprioritaskan nilai `.env.local` jika variabel yang sama didefinisikan di kedua file. Jalankan ulang server lokal setelah mengubah variabel environment.

- Aktifkan provider **Email** untuk masuk dan daftar dengan email serta kata sandi.
- Atur **Site URL** di **Authentication → URL Configuration** ke URL aplikasi, misalnya `http://localhost:3000` saat pengembangan.
- Jika **Confirm email** aktif, arahkan tautan di template **Confirm signup** ke URL ini.

```text
{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email
```

Pengguna dapat masuk lewat `/login` dan mendaftar lewat `/signup`. Supabase menyimpan sesi dalam cookie `HttpOnly`. `/account` memverifikasi sesi di server dan menyediakan tombol keluar. Jika menambah halaman server yang memerlukan sesi, tambahkan rutenya ke `matcher` di `proxy.ts` agar cookie diperbarui. [Panduan Supabase Auth SSR](https://supabase.com/docs/guides/getting-started/tutorials/with-nextjs)

## Akses tabel

Deklarasikan aksi sekali per tabel di modul server. Contoh berikut mengasumsikan tabel `notes` yang sudah ada dengan primary key `id`.

```ts
import { createTableActions } from "@/lib/database/actions";

export const notes = createTableActions("notes");
```

- `get.list({ offset, limit })` dan `get.byId(id)` membaca data.
- `post.execute(values)` menambahkan satu baris.
- `put.execute(id, values)` memperbarui kolom yang dikirim.
- `delete.execute(id)` menghapus satu baris.

Kelas memerlukan konfigurasi Supabase dan sesi yang valid. Periksa `error` sebelum memakai `data` dari respons Supabase. Untuk baca satu baris, update, dan delete, `data: null` dapat berarti baris tidak ditemukan atau tidak terlihat oleh kebijakan RLS. Gunakan argumen kedua `createTableActions` jika nama primary key berbeda.

Aktifkan Row Level Security dan buat policy di setiap tabel yang diekspos ke Data API. Insert, update, dan delete mengembalikan baris, sehingga policy `SELECT` harus mengizinkan akses ke baris tersebut. [Panduan Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)

## shadcn/ui

`components.json` menunjuk ke `app/globals.css` untuk tema Tailwind v4. Komponen `Button` dan `Input` berada di `src/components/ui` dan sudah dipakai di formulir autentikasi. Utilitas `cn` berada di `lib/utils.ts`. [Konfigurasi shadcn/ui](https://ui.shadcn.com/docs/components-json)

## Struktur template undangan

Setiap desain memiliki slug kebab-case dan direktori versi seperti `v1`. Simpan komponen yang dipakai lintas desain di `src/features/invitations`, dan simpan desain serta data demonya di `src/templates`.

```text
src/
  components/
    layout/
    template/
      serene_vows/
        index.ts
    ui/
  features/
    invitations/
      types.ts
      validation.ts
      components/
        RsvpForm.tsx
        WishesList.tsx
        MusicPlayer.tsx
        Countdown.tsx
  templates/
    registry.ts
    types.ts
    serene-vows/
      v1/
        Template.tsx
        config.ts
        schema.ts
        demo.ts
        styles.module.css
        sections/
          CoverSection.tsx
          QuoteSection.tsx
          CoupleSection.tsx
          CountdownSection.tsx
          EventsSection.tsx
          GallerySection.tsx
          HostsSection.tsx
          RsvpSection.tsx
          ClosingSection.tsx
    nama-template-lain/
      v1/
        Template.tsx
        config.ts
        schema.ts
        demo.ts
        styles.module.css
        sections/
public/
  templates/
    serene-vows/
      v1/
        thumbnail.webp
        decoration.webp
```

`Template.tsx` menyusun section. `config.ts` menentukan slug, versi, nama, deskripsi, dan thumbnail. `schema.ts` memvalidasi data yang diterima template. `demo.ts` berisi data contoh dan `styles.module.css` memuat gaya khusus versi tersebut. Simpan foto, dekorasi, dan audio di direktori publik dengan slug serta versi yang sama. `src/components/template/serene_vows/index.ts` mengekspor komponen Serene Vows untuk dipakai dari direktori komponen.

Untuk menambah desain atau versi, buat direktori yang sesuai, tambahkan aset dan data demo, lalu daftarkan `config`, `schema`, `demo`, dan `Template` di `src/templates/registry.ts`. Buka `/templates/{slug}/{version}` untuk melihatnya. Serene Vows tersedia di `/templates/serene-vows/v1?to=Nama%20Tamu`. Konfirmasi RSVP dan ucapan pada demo hanya berlaku sampai halaman dimuat ulang.

| Nama file              | Isi                              |
| ---------------------- | -------------------------------- |
| `CoverSection.tsx`     | Pembuka undangan                 |
| `QuoteSection.tsx`     | Kutipan atau ayat                |
| `CoupleSection.tsx`    | Profil pasangan dan keluarga     |
| `CountdownSection.tsx` | Tampilan hitung mundur           |
| `EventsSection.tsx`    | Akad, resepsi, dan acara lainnya |
| `StorySection.tsx`     | Cerita pasangan                  |
| `GallerySection.tsx`   | Galeri foto                      |
| `HostsSection.tsx`     | Turut mengundang                 |
| `RsvpSection.tsx`      | Tampilan RSVP dan ucapan         |
| `ClosingSection.tsx`   | Penutup                          |

Pilih section sesuai isi setiap desain. `StorySection.tsx` dapat ditambahkan jika template menampilkan cerita pasangan.
