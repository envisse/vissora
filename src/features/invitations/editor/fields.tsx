import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import { TextField } from "@/src/components/ui/text-field";

import type {
  EditorEvent,
  EditorPhoto,
  Gallery,
  InvitationText,
  Person,
} from "./demo";

const control =
  "h-11 w-full min-w-0 rounded-xl border border-brand-line bg-white px-3.5 text-base text-brand-ink outline-none focus-visible:ring-2 focus-visible:ring-brand-primary";
const label = "text-sm font-semibold text-brand-copy";
const pair = "grid gap-4 sm:grid-cols-2";

export function Field({
  className,
  ...props
}: ComponentProps<typeof TextField>) {
  return (
    <TextField
      {...props}
      labelClassName={label}
      className={cn(control, className)}
    />
  );
}

function TextArea({
  id,
  title,
  value,
  onChange,
}: {
  id: string;
  title: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="grid gap-2">
      <label className={label} htmlFor={id}>
        {title}
      </label>
      <textarea
        id={id}
        rows={3}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(control, "h-auto min-h-24 resize-y py-2.5")}
      />
    </div>
  );
}

export function Portrait({
  person,
  groom = false,
  className,
}: {
  person: Person;
  groom?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid aspect-square shrink-0 place-items-center overflow-hidden rounded-full bg-[#e5e5db]",
        groom && "bg-[#dce5db]",
        className,
      )}
    >
      {person.photo ? (
        <img className="size-full object-cover" src={person.photo} alt="" />
      ) : (
        <div aria-hidden="true" className="absolute inset-0">
          <span
            className={cn(
              "absolute top-[12%] left-[25%] h-[55%] w-1/2 rounded-t-full rounded-b-[35%] bg-[#83735f]",
              groom && "bg-[#57584e]",
            )}
          />
          <span
            className={cn(
              "absolute inset-x-[14%] bottom-0 h-[39%] rounded-t-full bg-[#f8f5eb]",
              groom && "bg-[#64725f]",
            )}
          />
          <span className="absolute top-[27%] left-[30%] h-[43%] w-[40%] rounded-[52%] bg-[#dec0aa]" />
          {groom && (
            <span className="absolute bottom-[8%] left-[28%] h-[23%] w-[44%] bg-[#f6f3e8] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          )}
        </div>
      )}
    </div>
  );
}

export function PersonFields({
  title,
  person,
  groom,
  onChange,
  onPhoto,
}: {
  title: string;
  person: Person;
  groom?: boolean;
  onChange: (value: Person) => void;
  onPhoto: (file: File) => void;
}) {
  return (
    <fieldset className="grid min-w-0 gap-4">
      <legend className="sr-only">{title}</legend>
      <div className="flex items-center gap-3">
        <h3 className="mr-auto text-base font-semibold text-brand-copy sm:text-lg">
          {title}
        </h3>
        <label className="relative flex cursor-pointer items-center gap-3 rounded-lg text-xs font-medium text-brand-primary focus-within:ring-2 focus-within:ring-brand-primary">
          Ubah foto
          <input
            type="file"
            accept="image/jpeg,image/png"
            aria-label={`Ubah foto ${title.toLowerCase()}`}
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onPhoto(file);
              event.target.value = "";
            }}
          />
          <Portrait person={person} groom={groom} className="size-10 text-xs" />
        </label>
      </div>
      <Field
        label="Nama lengkap *"
        required
        value={person.name}
        onChange={(event) => onChange({ ...person, name: event.target.value })}
      />
      <Field
        label="Nama panggilan"
        value={person.nickname}
        onChange={(event) =>
          onChange({ ...person, nickname: event.target.value })
        }
      />
      <div className={pair}>
        <Field
          label="Nama ayah (opsional)"
          value={person.father}
          onChange={(event) =>
            onChange({ ...person, father: event.target.value })
          }
        />
        <Field
          label="Nama ibu (opsional)"
          value={person.mother}
          onChange={(event) =>
            onChange({ ...person, mother: event.target.value })
          }
        />
      </div>
    </fieldset>
  );
}

export function EventFields({
  events,
  selected,
  onSelect,
  onChange,
  onAdd,
}: {
  events: EditorEvent[];
  selected: EditorEvent;
  onSelect: (id: string) => void;
  onChange: (event: EditorEvent) => void;
  onAdd: () => void;
}) {
  return (
    <div className="grid gap-4">
      <div>
        <h3 className="text-lg font-semibold text-brand-copy">Acara kalian</h3>
        <p className="mt-1 text-sm text-brand-muted">
          Isi jadwal dan lokasi biar tamu nggak bingung.
        </p>
      </div>
      <div
        className="flex flex-wrap gap-1 rounded-2xl bg-brand-mist p-1"
        aria-label="Pilih acara"
      >
        {events.map((event) => (
          <Button
            key={event.id}
            type="button"
            variant="ghost"
            size="sm"
            aria-pressed={event.id === selected.id}
            onClick={() => onSelect(event.id)}
            className={cn(
              "min-w-0 flex-1 rounded-full text-brand-muted",
              event.id === selected.id &&
                "bg-brand-ice font-semibold text-brand-primary",
            )}
          >
            {event.title || "Acara baru"}
          </Button>
        ))}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label="Tambah acara"
          className="rounded-full text-brand-primary"
          onClick={onAdd}
        >
          +
        </Button>
      </div>
      <Field
        label="Nama acara *"
        required
        value={selected.title}
        onChange={(event) =>
          onChange({ ...selected, title: event.target.value })
        }
      />
      <Field
        label="Tanggal acara *"
        type="date"
        required
        value={selected.date}
        onChange={(event) =>
          onChange({ ...selected, date: event.target.value })
        }
      />
      <div className={pair}>
        <Field
          label="Mulai *"
          type="time"
          required
          value={selected.start}
          onChange={(event) =>
            onChange({ ...selected, start: event.target.value })
          }
        />
        <Field
          label="Selesai"
          type="time"
          value={selected.end}
          onChange={(event) =>
            onChange({ ...selected, end: event.target.value })
          }
        />
      </div>
      <label className={cn(label, "grid gap-2")}>
        Zona waktu
        <select
          className={cn(control, "font-normal")}
          value={selected.timezone}
          onChange={(event) =>
            onChange({
              ...selected,
              timezone: event.target.value as EditorEvent["timezone"],
            })
          }
        >
          <option value="WIB">WIB (UTC+7)</option>
          <option value="WITA">WITA (UTC+8)</option>
          <option value="WIT">WIT (UTC+9)</option>
        </select>
      </label>
      <Field
        label="Nama tempat *"
        required
        value={selected.venue}
        onChange={(event) =>
          onChange({ ...selected, venue: event.target.value })
        }
      />
      <Field
        label="Alamat lengkap *"
        required
        value={selected.address}
        onChange={(event) =>
          onChange({ ...selected, address: event.target.value })
        }
      />
      <Field
        label="Link Google Maps"
        type="url"
        placeholder="https://maps.google.com/..."
        value={selected.mapsUrl}
        onChange={(event) =>
          onChange({ ...selected, mapsUrl: event.target.value })
        }
      />
    </div>
  );
}

export function TextFields({
  text,
  onChange,
}: {
  text: InvitationText;
  onChange: (text: InvitationText) => void;
}) {
  return (
    <div className="grid gap-4">
      <h3 className="text-lg font-semibold text-brand-copy">Teks undangan</h3>
      <Field
        label="Judul pembuka"
        value={text.title}
        onChange={(event) => onChange({ ...text, title: event.target.value })}
      />
      <TextArea
        id="editor-introduction"
        title="Kalimat pembuka"
        value={text.introduction}
        onChange={(value) => onChange({ ...text, introduction: value })}
      />
      <Field
        label="Judul bagian acara"
        value={text.eventTitle}
        onChange={(event) =>
          onChange({ ...text, eventTitle: event.target.value })
        }
      />
      <TextArea
        id="editor-event-description"
        title="Pengantar acara"
        value={text.eventDescription}
        onChange={(value) => onChange({ ...text, eventDescription: value })}
      />
      <TextArea
        id="editor-closing"
        title="Kalimat penutup"
        value={text.closing}
        onChange={(value) => onChange({ ...text, closing: value })}
      />
    </div>
  );
}

export const galleryLimit = 20;

export function GalleryFields({
  gallery,
  onChange,
  onUpload,
  onRemove,
}: {
  gallery: Gallery;
  onChange: (gallery: Gallery) => void;
  onUpload: (files: File[]) => void;
  onRemove: (photo: EditorPhoto) => void;
}) {
  function move(id: string, target: number) {
    const index = gallery.photos.findIndex((photo) => photo.id === id);
    if (
      index < 0 ||
      target < 0 ||
      target >= gallery.photos.length ||
      index === target
    )
      return;
    const photos = [...gallery.photos];
    const [photo] = photos.splice(index, 1);
    photos.splice(target, 0, photo);
    onChange({ ...gallery, photos });
  }

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-brand-copy">Galeri foto</h3>
        <label className="relative inline-flex cursor-pointer">
          <input
            type="checkbox"
            aria-label="Tampilkan galeri"
            checked={gallery.enabled}
            onChange={(event) =>
              onChange({ ...gallery, enabled: event.target.checked })
            }
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className="h-6 w-11 rounded-full bg-brand-line p-1 motion-safe:transition-colors peer-checked:bg-emerald-700/65 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary after:block after:size-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform peer-checked:after:translate-x-5"
          />
        </label>
      </div>
      <Field
        label="Judul bagian"
        value={gallery.title}
        onChange={(event) =>
          onChange({ ...gallery, title: event.target.value })
        }
      />
      <TextArea
        id="editor-gallery-description"
        title="Deskripsi (opsional)"
        value={gallery.description}
        onChange={(value) => onChange({ ...gallery, description: value })}
      />
      <label className="relative grid cursor-pointer justify-items-center gap-2 rounded-2xl border border-dashed border-brand-primary/35 bg-brand-mist p-6 text-center text-brand-primary focus-within:ring-2 focus-within:ring-brand-primary">
        <span aria-hidden="true" className="text-2xl">
          ↑
        </span>
        <strong className="text-sm">Tambah foto dari perangkat</strong>
        <small className="text-xs text-brand-muted">
          JPG / PNG · maks. 10 MB per foto
        </small>
        <input
          type="file"
          accept="image/jpeg,image/png"
          multiple
          className="sr-only"
          onChange={(event) => {
            onUpload(Array.from(event.target.files ?? []));
            event.target.value = "";
          }}
        />
      </label>
      <div className="flex flex-wrap justify-between gap-1 text-xs text-brand-muted">
        <strong>
          {gallery.photos.length} dari {galleryLimit} foto
        </strong>
        <span>Geser untuk atur urutan</span>
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {gallery.photos.map((photo, index) => (
          <li
            key={photo.id}
            draggable
            onDragStart={(event) =>
              event.dataTransfer.setData("text/plain", photo.id)
            }
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              move(event.dataTransfer.getData("text/plain"), index);
            }}
            className="min-w-0 rounded-xl border border-brand-line p-1.5"
          >
            <div className="relative">
              <img
                src={photo.src}
                alt=""
                className="aspect-[2/1] w-full rounded-lg object-cover"
              />
              {index === 0 && (
                <span className="absolute top-1 left-1 rounded-full bg-white px-2 py-1 text-[10px] font-semibold text-brand-copy">
                  SAMPUL
                </span>
              )}
              <button
                type="button"
                aria-label={`Hapus ${photo.name}`}
                onClick={() => onRemove(photo)}
                className="absolute top-1 right-1 grid size-7 cursor-pointer place-items-center rounded-full bg-white text-brand-copy hover:text-destructive focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <XMarkIcon className="size-4" />
              </button>
            </div>
            <div className="flex items-center gap-1 px-1">
              <span
                className="mr-auto truncate py-2 text-xs text-brand-muted"
                title={photo.name}
              >
                {photo.name}
              </span>
              <button
                type="button"
                aria-label={`Geser ${photo.name} ke depan`}
                disabled={index === 0}
                onClick={() => move(photo.id, index - 1)}
                className="cursor-pointer rounded text-brand-primary disabled:opacity-30"
              >
                <ArrowLeftIcon className="size-4" />
              </button>
              <button
                type="button"
                aria-label={`Geser ${photo.name} ke belakang`}
                disabled={index === gallery.photos.length - 1}
                onClick={() => move(photo.id, index + 1)}
                className="cursor-pointer rounded text-brand-primary disabled:opacity-30"
              >
                <ArrowRightIcon className="size-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
