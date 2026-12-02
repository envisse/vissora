"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import { EyeIcon, MagnifyingGlassIcon } from "@/src/components/ui/heroicons";
import { Input } from "@/src/components/ui/input";

type Invitation = {
  id: string;
  name: string;
  theme: string;
  thumbnail?: string;
  demoHref?: string;
  editorHref?: string;
  createdAt: string;
  updatedAt: string;
};

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Makassar",
});

export function InvitationList({
  invitations,
}: {
  invitations: readonly Invitation[];
}) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLocaleLowerCase("id-ID");
  const visibleInvitations = invitations.filter(({ name, theme }) =>
    `${name} ${theme}`.toLocaleLowerCase("id-ID").includes(query),
  );

  if (!invitations.length) {
    return (
      <p className="mt-6 rounded-2xl border border-brand-line bg-white p-8 text-center text-sm text-brand-muted">
        Belum ada undangan. Pilih template untuk menambahkan undangan pertamamu.
      </p>
    );
  }

  return (
    <>
      <label className="relative mt-6 block w-full sm:ml-auto sm:max-w-xs">
        <span className="sr-only">Cari undangan atau tema</span>
        <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-brand-muted" />
        <Input
          type="search"
          placeholder="Cari undangan atau tema…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="rounded-full border-brand-line bg-white pr-4 pl-10 text-brand-ink placeholder:text-brand-muted focus-visible:ring-brand-primary"
        />
      </label>
      <p role="status" className="sr-only">
        {visibleInvitations.length} undangan ditemukan
      </p>
      {visibleInvitations.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-brand-line bg-white p-8 text-center text-sm text-brand-muted">
          Belum ada undangan yang cocok dengan pencarianmu.
        </p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleInvitations.map((invitation) => (
            <li
              key={invitation.id}
              className="flex min-w-0 flex-col rounded-2xl border border-brand-line bg-white p-2.5 hover:shadow-sm motion-safe:transition-[box-shadow,translate] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5"
            >
              <div className="relative aspect-2/1 overflow-hidden rounded-xl bg-brand-mist">
                {invitation.thumbnail && (
                  <Image
                    src={invitation.thumbnail}
                    alt={`Sampul ${invitation.theme}`}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                )}
                <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-brand-copy">
                  Draf
                </span>
              </div>
              <div className="flex flex-1 flex-col px-2 pt-4 pb-1.5 sm:px-2.5">
                <h3 className="text-lg leading-snug font-semibold wrap-break-word text-brand-ink">
                  {invitation.name}
                </h3>
                <p className="mt-1.5 text-sm text-brand-muted">
                  Template {invitation.theme}
                </p>
                <div className="mt-3 mb-4 flex-1 space-y-1 text-xs text-brand-muted">
                  <p>
                    Dibuat{" "}
                    <time dateTime={invitation.createdAt}>
                      {dateFormatter.format(new Date(invitation.createdAt))}
                    </time>
                  </p>
                  <p>
                    Diperbarui{" "}
                    <time dateTime={invitation.updatedAt}>
                      {dateFormatter.format(new Date(invitation.updatedAt))}
                    </time>
                  </p>
                </div>
                {invitation.editorHref && (
                  <Button
                    asChild
                    className="w-full rounded-full bg-brand-primary font-semibold text-white hover:bg-brand-primary-hover"
                  >
                    <Link href={invitation.editorHref}>Edit draf</Link>
                  </Button>
                )}
                {invitation.demoHref && (
                  <Button
                    asChild
                    variant="outline"
                    className="mt-2 w-full rounded-full border-brand-line text-brand-ink"
                  >
                    <Link href={invitation.demoHref} prefetch={false}>
                      <EyeIcon className="size-4" />
                      Lihat demo template
                    </Link>
                  </Button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
