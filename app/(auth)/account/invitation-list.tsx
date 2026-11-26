"use client";

import { useRef, useState } from "react";
import { Button } from "@/src/components/ui/button";
import {
  EyeIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/lib/utils";
import styles from "../../landing.module.css";

export type Invitation = {
  id: string;
  name: string;
  couple: string;
  date: string;
  theme: string;
  plan: "Basic" | "Premium";
  tone: "olive" | "cloud" | "ivory";
  updated: string;
} & (
  | { status: "draft"; progress: number; nextStep: string }
  | { status: "online"; guests: number; wishes: number }
);

const filters = [
  { value: "all", label: "Semua" },
  { value: "draft", label: "Draf" },
  { value: "online", label: "Online" },
] as const;

const coverMotifs = { olive: "sprigs", cloud: "clouds", ivory: "frame" };

function InvitationCover({ invitation }: { invitation: Invitation }) {
  return (
    <div
      className={cn(styles.cover, "aspect-2/1! gap-[9%]!")}
      data-tone={invitation.tone}
      data-motif={coverMotifs[invitation.tone]}
    >
      {invitation.tone === "cloud" && (
        <>
          <span
            aria-hidden="true"
            className={cn(
              styles.cloud,
              "bottom-1/2 -left-2 w-1/3 text-white/80",
            )}
          />
          <span
            aria-hidden="true"
            className={cn(styles.cloud, "right-3 bottom-5 w-1/3 text-white/80")}
          />
        </>
      )}
      {invitation.tone === "olive" && (
        <>
          <span aria-hidden="true" className={styles.sprig} />
          <span
            aria-hidden="true"
            className={cn(styles.sprig, styles.sprigRight)}
          />
        </>
      )}
      <span className={styles.coverMark}>The wedding of</span>
      <span className={styles.coverNames}>{invitation.couple}</span>
      <span className={styles.coverMark}>{invitation.date}</span>
    </div>
  );
}

export function InvitationList({
  invitations,
}: {
  invitations: readonly Invitation[];
}) {
  const [filter, setFilter] =
    useState<(typeof filters)[number]["value"]>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Invitation | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const query = search.trim().toLocaleLowerCase("id-ID");
  const visibleInvitations = invitations.filter((invitation) => {
    const label = `${invitation.name} ${invitation.theme}`.toLocaleLowerCase(
      "id-ID",
    );
    return (
      (filter === "all" || invitation.status === filter) &&
      label.includes(query)
    );
  });

  function showPreview(invitation: Invitation) {
    setSelected(invitation);
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter status undangan"
          className="flex gap-2"
        >
          {filters.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              size="sm"
              variant="ghost"
              aria-pressed={filter === value}
              className="rounded-full px-4 text-brand-copy hover:bg-brand-mist focus-visible:ring-brand-primary aria-pressed:bg-brand-ice aria-pressed:font-semibold aria-pressed:text-brand-primary sm:px-6"
              onClick={() => setFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Cari undangan</span>
          <MagnifyingGlassIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-brand-muted" />
          <Input
            type="search"
            placeholder="Cari undangan atau tema…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="rounded-full border-brand-line bg-white pr-4 pl-10 text-brand-ink placeholder:text-brand-muted focus-visible:ring-brand-primary"
          />
        </label>
      </div>

      <p role="status" className="sr-only">
        {visibleInvitations.length} undangan ditemukan
      </p>
      {visibleInvitations.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-brand-line bg-white p-8 text-center text-sm text-brand-muted motion-safe:animate-ui-enter">
          Belum ada undangan yang cocok. Coba kata kunci atau filter lain.
        </p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleInvitations.map((invitation) => (
            <li
              key={invitation.id}
              className="flex min-w-0 flex-col rounded-2xl border border-brand-line bg-white p-2.5 hover:shadow-sm motion-safe:transition-[box-shadow,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 motion-safe:animate-ui-enter"
            >
              <div className="relative">
                <div aria-hidden="true">
                  <InvitationCover invitation={invitation} />
                </div>
                <span
                  className={cn(
                    "absolute top-3 left-3 z-10 rounded-full px-3 py-1 text-xs font-medium",
                    invitation.status === "draft"
                      ? "bg-white text-brand-copy"
                      : "bg-emerald-50 text-emerald-800",
                  )}
                >
                  {invitation.status === "draft" ? "Draf" : "Online"}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-2 pt-4 pb-1.5 sm:px-2.5">
                <h3 className="text-lg leading-snug font-semibold wrap-break-word text-brand-ink">
                  {invitation.name}
                </h3>
                <p className="mt-1.5 text-xs text-brand-muted">
                  {invitation.theme} · {invitation.plan}
                </p>

                <div className="mt-4 mb-5 flex-1 space-y-2.5 text-xs leading-relaxed text-brand-muted">
                  {invitation.status === "draft" ? (
                    <>
                      <div className="flex justify-between gap-2">
                        <span>Progres pengisian</span>
                        <span className="font-semibold text-brand-primary">
                          {invitation.progress}%
                        </span>
                      </div>
                      <progress
                        aria-label={`Progres pengisian ${invitation.name}`}
                        max={100}
                        value={invitation.progress}
                        className="block h-1.5 w-full appearance-none overflow-hidden rounded-full bg-brand-mist [&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:bg-brand-primary/65 [&::-webkit-progress-bar]:bg-brand-mist [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-brand-primary/65"
                      />
                      <p>{invitation.nextStep}</p>
                    </>
                  ) : (
                    <>
                      <p className="text-emerald-800">
                        Undangan siap dibagikan.
                      </p>
                      <p className="border-t border-brand-line pt-2.5">
                        {invitation.guests} tamu hadir · {invitation.wishes}{" "}
                        ucapan
                      </p>
                    </>
                  )}
                </div>

                <Button
                  type="button"
                  onClick={() => showPreview(invitation)}
                  className="w-full justify-between rounded-full bg-brand-primary px-4 font-semibold text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary"
                >
                  {invitation.status === "draft"
                    ? "Pratinjau draf"
                    : "Lihat undangan"}
                  <EyeIcon className="size-4" />
                </Button>
                <p className="mt-2.5 text-xs text-brand-muted">
                  {invitation.updated}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="invitation-preview-title"
        onClose={() => setSelected(null)}
        className="fixed inset-0 m-auto max-h-[calc(100dvh_-_2rem)] w-[calc(100%_-_2rem)] max-w-lg overflow-y-auto rounded-3xl border border-brand-line bg-white p-5 text-brand-ink shadow-xl backdrop:bg-brand-ink/55 motion-safe:open:animate-ui-enter sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id="invitation-preview-title" className="text-xl font-bold">
              Pratinjau undangan
            </h2>
            <p className="mt-1 text-sm text-brand-copy">{selected?.name}</p>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Tutup pratinjau"
            className="rounded-full text-brand-copy hover:bg-brand-mist focus-visible:ring-brand-primary"
            onClick={() => dialog.current?.close()}
          >
            <XMarkIcon className="size-5" />
          </Button>
        </div>
        {selected && <InvitationCover invitation={selected} />}
      </dialog>
    </>
  );
}
