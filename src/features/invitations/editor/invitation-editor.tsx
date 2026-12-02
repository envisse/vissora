"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import {
  ArrowLeftIcon,
  CheckIcon,
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  HeartIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import { MusicPlayer } from "../components/MusicPlayer";

import {
  type EditorTheme,
  sections,
  type Draft,
  type EditorEvent,
  type EditorPhoto,
  type Section,
} from "./demo";
import {
  EventFields,
  GalleryFields,
  PersonFields,
  TextFields,
  galleryLimit,
} from "./fields";
import { MusicFields } from "./music-fields";
import { coupleName, PreviewSection } from "./preview";
import { TemplatePreview } from "./template-preview";

const action =
  "rounded-full bg-brand-primary px-6 font-semibold text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary";
const outline =
  "rounded-full border-brand-line bg-white px-5 font-semibold text-brand-copy focus-visible:ring-brand-primary";
const maxPhotoSize = 10 * 1024 * 1024;
const dialogStyle =
  "fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-h-[calc(100dvh_-_2rem)] overflow-y-auto overscroll-y-none rounded-3xl border border-brand-line bg-white text-brand-ink shadow-xl backdrop:bg-brand-ink/55 motion-safe:open:animate-ui-enter";

export function InvitationEditor({
  theme,
  previewSrc,
  initialDraft,
}: {
  theme: EditorTheme;
  previewSrc?: string;
  initialDraft: Draft;
}) {
  const [draft, setDraft] = useState(initialDraft);
  const [section, setSection] = useState<Section>("couple");
  const [eventId, setEventId] = useState(initialDraft.events[0].id);
  const [mobile, setMobile] = useState(false);
  const [activePanel, setActivePanel] = useState<"preview" | "form">("preview");
  const [notice, setNotice] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const preview = useRef<HTMLDialogElement>(null);
  const formScroll = useRef<HTMLDivElement>(null);
  const photoUrls = useRef(new Set<string>());
  const nextId = useRef(1);

  const selectedEvent =
    draft.events.find((event) => event.id === eventId) ?? draft.events[0];
  const step = sections.findIndex(({ id }) => id === section);
  const nextSection = sections[step + 1];
  const name = coupleName(draft);
  const audioSrc = draft.audio?.src;

  useEffect(() => {
    if (audioSrc?.startsWith("blob:"))
      return () => URL.revokeObjectURL(audioSrc);
  }, [audioSrc]);

  useEffect(() => {
    const urls = photoUrls.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  function chooseSection(value: Section) {
    setNotice("");
    if (section === value) return;
    setSection(value);
    formScroll.current?.scrollTo({ top: 0 });
  }

  function editFromPreview(value: Section) {
    chooseSection(value);
    setActivePanel("form");
  }

  function selectEventFromPreview(id: string) {
    setEventId(id);
    editFromPreview("events");
  }

  function changeDraft<Key extends keyof Draft>(key: Key, value: Draft[Key]) {
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function changeEvent(event: EditorEvent) {
    setDraft((current) => ({
      ...current,
      events: current.events.map((item) =>
        item.id === event.id ? event : item,
      ),
    }));
  }

  function addEvent() {
    const id = `acara-${nextId.current++}`;
    const event: EditorEvent = {
      id,
      title: "",
      date: selectedEvent.date,
      start: "",
      end: "",
      timezone: selectedEvent.timezone,
      venue: "",
      address: "",
      mapsUrl: "",
    };
    setDraft((current) => ({ ...current, events: [...current.events, event] }));
    setEventId(id);
    formScroll.current?.scrollTo({ top: 0 });
  }

  function photoUrl(file: File) {
    if (
      !["image/jpeg", "image/png"].includes(file.type) ||
      !file.size ||
      file.size > maxPhotoSize
    )
      return undefined;
    const url = URL.createObjectURL(file);
    photoUrls.current.add(url);
    return url;
  }

  function releasePhoto(url?: string) {
    if (url && photoUrls.current.delete(url)) URL.revokeObjectURL(url);
  }

  function changePortrait(key: "bride" | "groom", file: File) {
    const url = photoUrl(file);
    if (!url) {
      setNotice("Pilih foto JPG atau PNG dengan ukuran maksimal 10 MB.");
      return;
    }
    releasePhoto(draft[key].photo);
    changeDraft(key, { ...draft[key], photo: url });
    setNotice("");
  }

  function uploadGallery(files: File[]) {
    const room = galleryLimit - draft.gallery.photos.length;
    const photos: EditorPhoto[] = [];
    let skipped = 0;
    for (const file of files) {
      const url = photos.length < room ? photoUrl(file) : undefined;
      if (url)
        photos.push({
          id: `foto-${nextId.current++}`,
          src: url,
          name: file.name,
        });
      else skipped++;
    }

    if (photos.length)
      changeDraft("gallery", {
        ...draft.gallery,
        photos: [...draft.gallery.photos, ...photos],
      });
    setNotice(
      skipped
        ? `${skipped} foto tidak ditambahkan. Gunakan JPG atau PNG hingga 10 MB dan maksimal 20 foto.`
        : "",
    );
  }

  function showPreview() {
    const dialog = preview.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    setPreviewOpen(true);
    dialog.scrollTop = 0;
  }

  return (
    <div
      lang="id"
      className="flex h-dvh shrink-0 flex-col overflow-clip bg-white text-brand-ink"
    >
      <header className="z-10 flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3 border-b border-brand-line bg-white px-4 py-3 sm:px-7 lg:min-h-20 lg:px-8">
        <Link
          href="/"
          aria-label="Vissora"
          className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-brand-ink sm:text-2xl"
        >
          <HeartIcon className="size-7 text-brand-primary" /> vissora
        </Link>
        <Link
          href="/account#undangan"
          className="inline-flex items-center gap-1.5 rounded text-sm text-brand-muted hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <ArrowLeftIcon className="size-3.5" /> Undanganku
        </Link>
        <div className="order-last flex min-w-0 basis-full items-center gap-3 lg:order-none lg:basis-auto lg:border-l lg:border-brand-line lg:pl-6">
          <h1 className="truncate text-lg font-bold sm:text-xl" title={name}>
            {name}
          </h1>
          <span className="rounded-full bg-brand-mist px-3 py-1 text-xs font-semibold text-brand-muted">
            Draf
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <span className="hidden items-center gap-1 text-xs text-brand-muted xl:inline-flex">
            Draf contoh
          </span>
          <Button
            type="button"
            variant="outline"
            className={outline}
            onClick={showPreview}
          >
            Pratinjau draf
          </Button>
          <Button
            type="button"
            className={action}
            disabled
            title="Penerbitan belum tersedia di editor demo"
          >
            Terbitkan
          </Button>
        </div>
      </header>

      <div
        role="group"
        aria-label="Panel editor"
        className="grid shrink-0 grid-cols-2 gap-1 border-b border-brand-line bg-brand-mist p-1 lg:hidden"
      >
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-controls="editor-stage"
          aria-pressed={activePanel === "preview"}
          className={cn(
            activePanel === "preview" && "bg-white text-brand-primary",
          )}
          onClick={() => setActivePanel("preview")}
        >
          Pratinjau tema
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-controls="editor-content"
          aria-pressed={activePanel === "form"}
          className={cn(
            activePanel === "form" && "bg-white text-brand-primary",
          )}
          onClick={() => setActivePanel("form")}
        >
          Konten undangan
        </Button>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] overflow-clip lg:grid-cols-[minmax(0,7fr)_minmax(22rem,3fr)]">
        <section
          id="editor-stage"
          aria-labelledby="editor-stage-title"
          className={cn(
            "col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col overflow-clip bg-brand-mist lg:visible",
            activePanel !== "preview" && "invisible",
          )}
        >
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 bg-white px-4 py-3 sm:px-7 lg:px-8">
            <div>
              <p className="text-[11px] font-semibold text-brand-muted uppercase">
                {previewSrc ? "Pratinjau tema" : "Pratinjau undangan"}
              </p>
              <h2
                id="editor-stage-title"
                className="mt-0.5 text-xl font-bold text-brand-copy sm:text-2xl"
              >
                {theme.name}
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <div
                className="flex rounded-full bg-brand-ice/90 p-1"
                role="group"
                aria-label="Ukuran pratinjau"
              >
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={!mobile}
                  onClick={() => setMobile(false)}
                  className={cn(
                    "rounded-full px-3 text-brand-copy sm:px-5",
                    !mobile && "bg-white font-semibold text-brand-primary",
                  )}
                >
                  <ComputerDesktopIcon className="size-4" /> Web
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={mobile}
                  onClick={() => setMobile(true)}
                  className={cn(
                    "rounded-full px-3 text-brand-copy sm:px-5",
                    mobile && "bg-white font-semibold text-brand-primary",
                  )}
                >
                  <DevicePhoneMobileIcon className="size-4" /> Mobile
                </Button>
              </div>
            </div>
          </div>

          {previewSrc ? (
            <TemplatePreview
              src={previewSrc}
              name={theme.name}
              mobile={mobile}
              couple={draft}
            />
          ) : (
            <div
              className={cn(
                "min-h-0 w-full flex-1 overflow-y-auto overscroll-y-none",
                mobile && "mx-auto max-w-97.5",
              )}
            >
              <PreviewSection
                draft={draft}
                theme={theme}
                section={section === "audio" ? "couple" : section}
                selectedEvent={selectedEvent.id}
                onSection={editFromPreview}
                onEvent={
                  section === "events" ? selectEventFromPreview : undefined
                }
              />
            </div>
          )}
        </section>

        <aside
          id="editor-content"
          aria-labelledby="editor-content-title"
          className={cn(
            "col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col overflow-clip border-brand-line bg-white lg:visible lg:col-start-2 lg:border-l",
            activePanel !== "form" && "invisible",
          )}
        >
          <div className="shrink-0 px-4 pt-5 sm:px-7 lg:px-7">
            <h2
              id="editor-content-title"
              className="text-xl font-bold text-brand-copy sm:text-2xl"
            >
              Konten undangan
            </h2>
            <p className="mt-1 text-sm text-brand-muted">
              {theme.name} · Formulir umum
            </p>
            <div
              role="group"
              aria-label="Bagian undangan"
              className="mt-6 grid grid-cols-5 gap-1 rounded-full bg-brand-mist p-1"
            >
              {sections.map(({ id, label }) => (
                <Button
                  key={id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={section === id}
                  onClick={() => chooseSection(id)}
                  className={cn(
                    "min-w-0 rounded-full px-1 text-xs text-brand-muted sm:text-sm",
                    section === id &&
                      "bg-white font-semibold text-brand-primary",
                  )}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div
            ref={formScroll}
            className="min-h-0 flex-1 overflow-y-auto overscroll-y-none px-4 py-5 sm:px-7"
          >
            <form
              id="invitation-editor-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (nextSection) chooseSection(nextSection.id);
                else showPreview();
              }}
              className="space-y-5"
            >
              {section === "couple" && (
                <>
                  <PersonFields
                    title="Mempelai perempuan"
                    person={draft.bride}
                    onChange={(person) => changeDraft("bride", person)}
                    onPhoto={(file) => changePortrait("bride", file)}
                  />
                  <hr className="border-brand-line" />
                  <PersonFields
                    title="Mempelai laki-laki"
                    person={draft.groom}
                    groom
                    onChange={(person) => changeDraft("groom", person)}
                    onPhoto={(file) => changePortrait("groom", file)}
                  />
                  <div className="space-y-1.5 rounded-xl bg-brand-mist p-4 text-xs leading-relaxed text-brand-muted">
                    <p>Nama lengkap muncul di bagian mempelai.</p>
                    <p>Nama panggilan dipakai untuk judul undangan.</p>
                  </div>
                </>
              )}
              {section === "events" && (
                <EventFields
                  events={draft.events}
                  selected={selectedEvent}
                  onSelect={setEventId}
                  onChange={changeEvent}
                  onAdd={addEvent}
                />
              )}
              {section === "text" && (
                <TextFields
                  text={draft.text}
                  onChange={(text) => changeDraft("text", text)}
                />
              )}
              {section === "gallery" && (
                <GalleryFields
                  gallery={draft.gallery}
                  onChange={(gallery) => changeDraft("gallery", gallery)}
                  onUpload={uploadGallery}
                  onRemove={(photo) => {
                    releasePhoto(photo.src);
                    changeDraft("gallery", {
                      ...draft.gallery,
                      photos: draft.gallery.photos.filter(
                        ({ id }) => id !== photo.id,
                      ),
                    });
                  }}
                />
              )}
              {section === "audio" && (
                <MusicFields
                  audio={draft.audio}
                  previewOpen={previewOpen}
                  onChange={(audio) => changeDraft("audio", audio)}
                />
              )}
              {notice && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 p-3 text-sm text-destructive"
                >
                  {notice}
                </p>
              )}
            </form>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-brand-line px-4 py-3 sm:px-7">
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-muted">
              <CheckIcon className="size-3.5" /> Pratinjau lokal
            </span>
            <Button
              type="submit"
              form="invitation-editor-form"
              className={cn(action, "sm:min-w-45")}
            >
              {nextSection
                ? `Lanjut ke ${nextSection.label.toLowerCase()}`
                : "Selesai mengisi"}
            </Button>
          </div>
        </aside>
      </div>

      <dialog
        ref={preview}
        onClose={() => setPreviewOpen(false)}
        aria-labelledby="editor-full-title"
        className={cn(dialogStyle, "max-w-5xl p-3 sm:p-5")}
      >
        <div className="sticky top-0 z-10 rounded-lg bg-white px-2 shadow-sm">
          <DialogHeader
            id="editor-full-title"
            title={`Pratinjau draf · ${name}`}
            onClose={() => preview.current?.close()}
          >
            {previewOpen && draft.audio?.enabled && (
              <MusicPlayer clip={draft.audio} className="static" />
            )}
          </DialogHeader>
        </div>
        <div className="overflow-hidden rounded-2xl">
          {sections.map(({ id }) =>
            id === "audio" ||
            (id === "gallery" && !draft.gallery.enabled) ? null : (
              <div key={id} id={`editor-full-${id}`} className="scroll-mt-12">
                <PreviewSection
                  draft={draft}
                  theme={theme}
                  section={id}
                  onJumpToEvents={() =>
                    document
                      .getElementById("editor-full-events")
                      ?.scrollIntoView({ block: "start" })
                  }
                />
              </div>
            ),
          )}
        </div>
      </dialog>
    </div>
  );
}

function DialogHeader({
  id,
  title,
  onClose,
  children,
}: {
  id: string;
  title: string;
  onClose: () => void;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <h2 id={id} className="min-w-0 text-lg font-bold wrap-break-word">
        {title}
      </h2>
      <div className="flex shrink-0 items-center gap-2">
        {children}
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label="Tutup"
          className="rounded-full"
          onClick={onClose}
        >
          <XMarkIcon className="size-5" />
        </Button>
      </div>
    </div>
  );
}
