import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { getAccountProfile } from "@/lib/auth/account";
import { undanganUserService } from "@/src/services/undangan-user";
import { getTemplate } from "@/src/templates/registry";

import { InvitationList } from "./invitation-list";

export const metadata: Metadata = { title: "Ruang Kalian | Vissora" };

const joinDateFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Makassar",
});

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const profile = await getAccountProfile();
  if (!profile) redirect("/login");
  const [{ status }, records] = await Promise.all([
    searchParams,
    undanganUserService.list().catch(() => null),
  ]);
  const invitations = records?.map((record) => {
    const template = getTemplate(record.id_template)?.config;
    return {
      id: record.id,
      name: record.mempelai,
      theme: template?.name ?? record.id_template,
      thumbnail: template?.thumbnail,
      demoHref: template ? `/templates/${template.slug}` : undefined,
      editorHref: template ? `/editor/${record.id}` : undefined,
      createdAt: record.tanggal_dibuat,
      updatedAt: record.tanggal_update,
    };
  });
  const nameParts = profile.name.split(/\s+/);
  const initials = nameParts
    .slice(0, 2)
    .map((part) => Array.from(part)[0])
    .join("")
    .toUpperCase();
  const dateJoined = Date.parse(profile.createdAt);
  return (
    <div className="mx-auto w-full max-w-7xl px-5 pt-7 pb-12 sm:px-8 sm:pt-9 sm:pb-16 lg:px-12">
      <nav
        aria-label="Lokasi halaman"
        className="mb-7 flex items-center gap-2 text-sm text-brand-muted sm:mb-9"
      >
        <Link
          href="/"
          className="hover:text-brand-primary hover:underline motion-safe:transition-colors motion-safe:duration-200"
        >
          Beranda
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-brand-copy">
          Ruang kalian
        </span>
      </nav>

      <h1 className="text-3xl leading-tight font-medium tracking-tight wrap-break-word sm:text-4xl lg:text-5xl">
        Hai, {nameParts[0]}. Ini ruang kalian.
      </h1>
      <p className="mt-2 text-base leading-relaxed text-brand-muted">
        Satu tempat untuk profilmu dan semua undangan yang lagi kamu siapkan.
      </p>

      <section
        aria-labelledby="profile-name"
        className="mt-7 grid gap-5 rounded-3xl border border-brand-line bg-brand-mist p-5 motion-safe:animate-ui-enter sm:mt-8 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:p-7 lg:p-8"
      >
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <div
            aria-hidden="true"
            className="grid size-16 shrink-0 place-items-center rounded-full bg-brand-ice text-xl font-bold text-brand-primary sm:size-22 sm:text-2xl"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-brand-copy">Akun personal</p>
            <h2
              id="profile-name"
              className="mt-1 text-xl font-bold tracking-tight wrap-break-word sm:text-2xl"
            >
              {profile.name}
            </h2>
            {profile.email && (
              <p className="mt-1 text-sm wrap-anywhere text-brand-copy">
                {profile.email}
              </p>
            )}
            {Number.isFinite(dateJoined) && (
              <p className="mt-2 text-xs text-brand-muted">
                Bergabung sejak {joinDateFormatter.format(dateJoined)}
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:flex-col sm:items-stretch">
          <Button
            disabled
            type="button"
            variant="outline"
            className="rounded-full border-brand-line bg-white px-8 font-semibold text-brand-ink"
          >
            Ubah profil
          </Button>
          {invitations && (
            <p className="text-center text-xs text-brand-muted">
              {invitations.length} undangan tersimpan
            </p>
          )}
        </div>
      </section>

      {status === "sign-out-failed" && (
        <p
          role="alert"
          className="mt-5 rounded-xl border border-destructive/20 bg-white p-4 text-sm text-destructive motion-safe:animate-ui-enter"
        >
          Gagal keluar. Coba lagi.
        </p>
      )}

      <section
        id="undangan"
        aria-labelledby="invitations-title"
        className="mt-9 scroll-mt-24 sm:mt-11"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              id="invitations-title"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Undangan yang kamu buat
            </h2>
            <p className="mt-2 text-sm text-brand-muted sm:text-base">
              Kelola undangan dari template yang sudah kamu tambahkan.
            </p>
          </div>
          <Button
            asChild
            className="rounded-full bg-brand-primary px-6 font-semibold text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary"
          >
            <Link href="/#tema">Pilih tema undangan baru</Link>
          </Button>
        </div>

        {invitations ? (
          <InvitationList invitations={invitations} />
        ) : (
          <p
            role="alert"
            className="mt-6 rounded-2xl border border-brand-line bg-white p-5 text-sm text-destructive"
          >
            Undangan belum bisa dimuat. Muat ulang halaman untuk mencoba lagi.
          </p>
        )}
      </section>
    </div>
  );
}
