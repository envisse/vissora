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

### Email verifikasi Vissora

1. Aktifkan **Confirm email** pada provider **Email**.
2. Buka **Authentication → Email Templates → Confirm sign up**, isi subjek dengan **Verifikasi email akun Vissora**, lalu salin seluruh isi [confirmation.html](supabase/templates/confirmation.html) ke bagian HTML dan simpan. Tautan di template memakai **Site URL** untuk menuju `/auth/confirm` di aplikasi.
3. Di **Authentication → Custom SMTP**, hubungkan penyedia SMTP, isi nama pengirim dengan **Vissora**, dan gunakan alamat pengirim pada domain yang sudah diverifikasi di penyedia SMTP. Dengan konfigurasi ini, kolom **From** memakai identitas Vissora.

[Panduan template email Supabase](https://supabase.com/docs/guides/auth/auth-email-templates) · [Panduan custom SMTP](https://supabase.com/docs/guides/auth/auth-smtp)

Untuk mengaktifkan tombol **Daftar dengan Google** di `/signup`:

1. Buat OAuth Client bertipe **Web application** di Google Cloud. Tambahkan URL aplikasi ke **Authorized JavaScript origins** dan URL callback yang ditampilkan Supabase ke **Authorized redirect URIs**. URL callback Supabase biasanya `https://<project-ref>.supabase.co/auth/v1/callback`.
2. Aktifkan provider **Google** di **Authentication → Sign In / Providers** pada dashboard Supabase, lalu masukkan Client ID dan Client Secret dari Google Cloud.
3. Di **Authentication → URL Configuration → Redirect URLs**, tambahkan `http://localhost:3000/auth/callback` untuk pengembangan dan `https://<domain-produksi>/auth/callback` untuk produksi. Sesuaikan keduanya dengan alamat aplikasi yang digunakan.

[Panduan konfigurasi Google di Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google)

Pengguna dapat masuk lewat `/login` dan mendaftar lewat `/signup`. Supabase menyimpan sesi dalam cookie `HttpOnly`. `/account` memverifikasi sesi di server dan menyediakan tombol keluar. Jika menambah halaman server yang memerlukan sesi, tambahkan rutenya ke `matcher` di `proxy.ts` agar cookie diperbarui. [Panduan Supabase Auth SSR](https://supabase.com/docs/guides/getting-started/tutorials/with-nextjs)

## Akses tabel

`public.invitation_user` menyimpan template yang ditambahkan ke profil. `id_template` berisi slug katalog. Supabase mengisi pemilik dan tanggal secara otomatis. [Migrasi skema undangan](supabase/migrations/20261128030000_rename_invitation_and_add_config_rsvp.sql) mengganti nama tabel lama dan menambahkan `invitation_config` serta `invitation_rsvp`. Operasi tabel profil tersedia di [service undangan](src/services/undangan-user.ts).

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

Setiap desain memiliki slug kebab-case dan berada di folder kategorinya di `src/components`. Komponen lintas desain berada di `src/features/invitations`.

```text
src/
  components/
    minimalis/
      serene-vows/
        Template.tsx
        config.ts
        schema.ts
        demo.ts
        styles.module.css
        preview-card.tsx
        sections/
      ivory-letter/
        Template.tsx
        config.ts
        schema.ts
        demo.ts
        styles.module.css
        preview-card.tsx
        sections/
      kitetsu/
        Template.tsx
        config.ts
        schema.ts
        demo.ts
        styles.module.css
        preview-card.tsx
        sections/
    template/
      preview-dialog.tsx
  features/
    invitations/
      types.ts
      validation.ts
      components/
  templates/
    registry.ts
    types.ts
public/
  templates/
    serene-vows/
    ivory-letter/
    kitetsu/
```

`Template.tsx` menyusun section. `config.ts` menentukan slug, kategori, nama, deskripsi, dan thumbnail. `schema.ts` memvalidasi data template. `demo.ts` menyediakan data awal dan data pratinjau. `styles.module.css` memuat gaya khusus desain, dan `preview-card.tsx` menyusun kartu katalog serta cuplikannya. Simpan aset di `public/templates/{slug}`.

Daftarkan `config`, `schema`, `demo`, `Template`, dan kartu preview di `src/templates/registry.ts`. Katalog mengelompokkan template terdaftar berdasarkan kategori di konfigurasi. Rute demo memakai slug langsung.

- `/templates/serene-vows?to=Nama%20Tamu`
- `/templates/ivory-letter?to=Nama%20Tamu`
- `/templates/kitetsu?to=Nama%20Tamu`

RSVP Ivory Letter dan Kitetsu disimpan di browser perangkat pengunjung untuk keperluan demo. RSVP Serene Vows berlaku sampai halaman dimuat ulang.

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
