"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useState,
  useTransition,
} from "react";

import { cn, formatRupiah } from "@/lib/utils";
import { confirmDemoPayment } from "@/src/features/invitations/actions";
import {
  maxPartnerNameLength,
  readPartnerName,
} from "@/src/features/invitations/registration";
import { Button } from "@/src/components/ui/button";
import { ArrowRightIcon, CheckIcon } from "@/src/components/ui/heroicons";
import { TextField } from "@/src/components/ui/text-field";

import { useCheckoutTemplate } from "./checkout-shell";
import { type CheckoutOrder, previewDuration } from "./model";
import { saveCheckoutOrder, useCheckoutOrder } from "./order-store";

const panel = "rounded-3xl border border-auth-line bg-white p-5 sm:p-7 lg:p-8";
const columns =
  "grid items-start gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-8";
const primary =
  "relative h-12 w-full rounded-xl bg-auth-accent font-bold text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent";
const outline =
  "h-12 rounded-xl border-auth-line bg-white font-semibold text-auth-accent hover:bg-brand-mist hover:text-auth-accent focus-visible:ring-auth-accent";
const inputStyle =
  "h-12 rounded-xl border-auth-line bg-white px-4 text-auth-ink placeholder:text-auth-placeholder focus-visible:ring-auth-accent sm:text-base";

function CheckoutHeading({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="mb-7 sm:mb-9">
      <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-brand-muted sm:mt-3 sm:text-base">
        {children}
      </p>
    </header>
  );
}

function SummaryRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt className="shrink-0">{label}</dt>
      <dd className="text-right wrap-anywhere">{children}</dd>
    </div>
  );
}

function OrderSummary({ order }: { order?: CheckoutOrder }) {
  const template = useCheckoutTemplate();
  const price = formatRupiah(template.price);
  return (
    <section className={panel} aria-label="Ringkasan pesanan">
      <h2 className="text-xl font-bold sm:text-2xl">Ringkasan pesanan</h2>
      <div className="my-5 flex items-center gap-4 sm:my-6">
        <div className="relative aspect-[4/5] w-20 shrink-0 overflow-hidden rounded-xl bg-brand-mist sm:w-24">
          <Image
            src={template.thumbnail}
            alt=""
            fill
            sizes="96px"
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold wrap-break-word sm:text-xl">
            {template.name}
          </h3>
          <p className="mt-1 text-sm text-brand-muted">
            1 template · 1 undangan
          </p>
          {template.palette && (
            <p className="mt-2 flex items-center gap-2 text-sm text-brand-muted">
              <span
                className="size-3 rounded-full"
                style={{ backgroundColor: template.palette.color }}
              />
              {template.palette.name}
            </p>
          )}
        </div>
      </div>
      <dl className="space-y-2 border-y border-auth-line py-4 text-sm text-brand-muted sm:text-base">
        {order ? (
          <>
            <SummaryRow label="Mempelai">
              <strong className="text-auth-ink">
                {order.names.join(" & ")}
              </strong>
            </SummaryRow>
            <SummaryRow label="ID simulasi">{order.id}</SummaryRow>
          </>
        ) : (
          <>
            <SummaryRow label="Harga template">
              <strong className="text-auth-ink">{price}</strong>
            </SummaryRow>
            <SummaryRow label="Biaya tambahan">Rp0</SummaryRow>
          </>
        )}
      </dl>
      <dl className="mt-4 font-bold">
        <SummaryRow label="Total pembayaran">
          <strong className="text-2xl sm:text-3xl">{price}</strong>
        </SummaryRow>
      </dl>
      <p className="mt-3 text-sm text-brand-muted">
        {order
          ? "Metode pembayaran · QRIS"
          : "Harga contoh untuk simulasi checkout."}
      </p>
    </section>
  );
}

export function CheckoutDetails() {
  const template = useCheckoutTemplate();
  const order = useCheckoutOrder(template.slug);

  return (
    <DetailsForm key={order?.id ?? template.slug} order={order ?? undefined} />
  );
}

function DetailsForm({ order }: { order?: CheckoutOrder }) {
  const template = useCheckoutTemplate();
  const router = useRouter();
  const [error, setError] = useState("");

  function continueToPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const first = readPartnerName(form.get("first"));
    const second = readPartnerName(form.get("second"));
    if (!first || !second) {
      setError("Isi kedua nama mempelai dengan benar sebelum lanjut.");
      return;
    }

    const invitationId = window.crypto.randomUUID();
    const saved = saveCheckoutOrder(template.slug, {
      id: checkoutReference(invitationId),
      invitationId,
      names: [first, second],
      expiresAt: Date.now() + previewDuration,
      status: "pending",
    });
    if (!saved) {
      setError(
        "Sesi checkout tidak bisa disimpan. Izinkan penyimpanan browser, lalu coba lagi.",
      );
      return;
    }
    router.push(`/checkout/${template.slug}/qris`);
  }

  return (
    <>
      <CheckoutHeading title="Detail pesanan">
        Isi nama kedua mempelai, lalu lanjutkan ke simulasi pembayaran.
      </CheckoutHeading>
      <form onSubmit={continueToPayment} className={columns}>
        <div className="grid gap-5">
          <section className={panel} aria-labelledby="partner-heading">
            <h2
              id="partner-heading"
              className="mb-5 text-xl font-bold sm:text-2xl"
            >
              Nama mempelai
            </h2>
            <div className="grid gap-3">
              <div>
                <TextField
                  id="checkout-first"
                  name="first"
                  label="Mempelai Pria *"
                  defaultValue={order?.names[0]}
                  placeholder="Contoh: Raka Mahendra"
                  required
                  maxLength={maxPartnerNameLength}
                  aria-describedby="checkout-first-hint"
                  className={inputStyle}
                  labelClassName="font-bold"
                />
                <p
                  id="checkout-first-hint"
                  className="mt-1.5 text-xs text-brand-muted sm:text-sm"
                >
                  Nama yang akan tampil di undangan.
                </p>
              </div>
              <div>
                <TextField
                  id="checkout-second"
                  name="second"
                  label="mempelai wanita *"
                  defaultValue={order?.names[1]}
                  placeholder="Contoh: Nova Pramesti"
                  required
                  maxLength={maxPartnerNameLength}
                  aria-describedby="checkout-second-hint"
                  className={inputStyle}
                  labelClassName="font-bold"
                />
                <p
                  id="checkout-second-hint"
                  className="mt-1.5 text-xs text-brand-muted sm:text-sm"
                >
                  Cek kembali ejaan nama sebelum lanjut.
                </p>
              </div>
            </div>
          </section>
          <section className={`${panel} flex flex-wrap items-center gap-4`}>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-ice">
              <Image
                src="/checkout/qris-simulasi.webp"
                alt=""
                width={24}
                height={24}
                unoptimized
                className="mix-blend-multiply"
              />
            </span>
            <div className="flex-1">
              <h2 className="text-xl font-bold">QRIS</h2>
              <p className="mt-1 text-sm text-brand-muted">
                Pindai dengan aplikasi bank atau dompet digital saat pembayaran
                aktif.
              </p>
            </div>
            <span className="rounded-full bg-brand-ice px-3 py-1 text-xs font-semibold text-auth-accent">
              Simulasi
            </span>
          </section>
        </div>
        <div>
          <OrderSummary />
          <Button type="submit" className={`${primary} mt-5`}>
            Lanjut ke QRIS
            <ArrowRightIcon className="absolute right-4 size-5" />
          </Button>
          {error && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {error}
            </p>
          )}
        </div>
      </form>
    </>
  );
}

function CheckoutMissingOrder() {
  const { slug } = useCheckoutTemplate();
  return (
    <section className={`${panel} mx-auto max-w-lg text-center`}>
      <h1 className="text-xl font-bold">Detail pesanan diperlukan</h1>
      <p className="mt-2 text-sm text-brand-muted">
        Isi nama mempelai untuk memulai simulasi checkout.
      </p>
      <Button asChild className={`${primary} mt-5`}>
        <Link href={`/checkout/${slug}`}>Isi detail pesanan</Link>
      </Button>
    </section>
  );
}

export function CheckoutPayment() {
  const { slug } = useCheckoutTemplate();
  const order = useCheckoutOrder(slug);
  if (order === undefined)
    return (
      <p role="status" className="text-center text-brand-muted">
        Memuat pesanan…
      </p>
    );
  if (!order) return <CheckoutMissingOrder />;
  return <PaymentPanel key={order.id} order={order} />;
}

function PaymentPanel({ order }: { order: CheckoutOrder }) {
  const { slug, price } = useCheckoutTemplate();
  const router = useRouter();
  const qrPath = `/checkout/${slug}/qris`;
  const loginHref = { pathname: "/login", query: { next: qrPath } };
  const completeHref =
    order.status === "paid" && order.invitationId
      ? paymentCompleteHref(slug, order.invitationId)
      : undefined;
  const [remaining, setRemaining] = useState(() =>
    Math.max(0, Math.ceil((order.expiresAt - Date.now()) / 1000)),
  );
  const [error, setError] = useState("");
  const [requiresLogin, setRequiresLogin] = useState(false);
  const [pending, startTransition] = useTransition();
  const expired = remaining === 0;
  const paid = Boolean(completeHref);
  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");

  useEffect(() => {
    if (paid) return;
    const timer = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((order.expiresAt - Date.now()) / 1000),
      );
      setRemaining(remaining);
      if (remaining === 0) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [order.expiresAt, paid]);

  function completeDemoPayment() {
    if (pending) return;
    if (Date.now() >= order.expiresAt) {
      setRemaining(0);
      return;
    }
    const invitationId = order.invitationId ?? window.crypto.randomUUID();
    if (
      !order.invitationId &&
      !saveCheckoutOrder(slug, { ...order, invitationId })
    ) {
      setError("Sesi checkout tidak bisa disimpan. Coba lagi.");
      return;
    }
    const [groom, bride] = order.names;
    const formData = new FormData();
    formData.set("invitationId", invitationId);
    formData.set("groom", groom);
    formData.set("bride", bride);
    setError("");
    setRequiresLogin(false);

    startTransition(async () => {
      try {
        const result = await confirmDemoPayment(slug, formData);
        if ("error" in result) {
          setError(result.error);
          setRequiresLogin(Boolean(result.requiresLogin));
          return;
        }
        saveCheckoutOrder(slug, {
          ...order,
          invitationId: result.invitationId,
          status: "paid",
        });
        router.push(paymentCompleteHref(slug, result.invitationId));
      } catch {
        setError("Undangan belum bisa disimpan. Coba lagi.");
      }
    });
  }

  return (
    <>
      <CheckoutHeading title="Bayar lewat QRIS">
        Cek total pesanan dan coba alur konfirmasi pembayaran.
      </CheckoutHeading>
      <div className={columns}>
        <section className={panel} aria-label="Pembayaran QRIS">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900 sm:text-sm">
              {paid
                ? "Simulasi selesai"
                : expired
                  ? "Kode simulasi kedaluwarsa"
                  : "Menunggu pembayaran simulasi"}
            </p>
            {!paid && !expired && (
              <p className="text-sm font-semibold text-brand-muted tabular-nums">
                Berlaku {minutes}:{seconds} lagi
              </p>
            )}
          </div>
          <div className="mt-5 grid justify-items-center gap-4 text-center">
            <div>
              <p className="text-sm text-brand-muted sm:text-base">
                Total pembayaran
              </p>
              <p className="mt-1 text-3xl font-bold sm:text-4xl">
                {formatRupiah(price)}
              </p>
            </div>
            <div className="rounded-2xl border border-auth-line bg-white p-4">
              <Image
                src="/checkout/qris-simulasi.webp"
                alt="Contoh kode QR untuk simulasi"
                width={224}
                height={224}
                unoptimized
                className="h-auto w-40 sm:w-52"
              />
            </div>
            <p className="text-sm font-medium text-brand-muted">
              Kode contoh · tidak dapat digunakan untuk membayar
            </p>
            {completeHref || (expired && !pending) ? (
              <Button
                asChild
                variant="outline"
                className={`${outline} mt-1 w-full sm:w-auto`}
              >
                <Link href={completeHref ?? `/checkout/${slug}`}>
                  {completeHref
                    ? "Lihat hasil simulasi"
                    : "Kembali ke detail pesanan"}
                </Link>
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                onClick={completeDemoPayment}
                loading={pending}
                loadingText="Menyimpan undangan…"
                className={`${outline} mt-1 w-full sm:w-auto`}
              >
                Sudah melakukan pembayaran
              </Button>
            )}
            <p className="text-sm text-brand-muted">
              Tombol simulasi ini menyimpan draf undangan ke akunmu.
            </p>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            {requiresLogin && (
              <Button asChild variant="link" className="text-auth-accent">
                <Link href={loginHref}>Masuk untuk melanjutkan</Link>
              </Button>
            )}
          </div>
        </section>
        <div className="grid gap-5">
          <OrderSummary order={order} />
          <section className={cn(panel, "bg-brand-mist")}>
            <h2 className="text-lg font-bold">Cara bayar</h2>
            <ol className="mt-3 list-inside list-decimal space-y-2 text-sm leading-relaxed text-brand-muted">
              <li>Buka pemindai QRIS di aplikasi pembayaran.</li>
              <li>Untuk transaksi aktif, pindai kode dan cek totalnya.</li>
              <li>Konfirmasi di aplikasi pembayaran.</li>
            </ol>
          </section>
        </div>
      </div>
    </>
  );
}

function checkoutReference(id: string) {
  return `SIM-${id.slice(0, 8).toUpperCase()}`;
}

function paymentCompleteHref(slug: string, id: string) {
  return `/checkout/${slug}/selesai?invitation=${id}`;
}

export function CheckoutComplete({
  invitation,
}: {
  invitation: { id: string; names: string } | null;
}) {
  const template = useCheckoutTemplate();
  if (!invitation) {
    return (
      <section className={`${panel} mx-auto max-w-lg text-center`}>
        <h1 className="text-xl font-bold">Pembayaran simulasi belum selesai</h1>
        <Button asChild className={`${primary} mt-5`}>
          <Link href={`/checkout/${template.slug}/qris`}>Kembali ke QRIS</Link>
        </Button>
      </section>
    );
  }

  return (
    <section
      className={`${panel} mx-auto max-w-2xl text-center sm:p-9 lg:p-10`}
    >
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-emerald-50 text-emerald-700">
        <CheckIcon className="size-8" />
      </div>
      <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
        Simulasi pembayaran berhasil
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">
        Undangan {invitation.names} sudah tersimpan sebagai draf di akunmu.
      </p>
      <div className="mt-6 rounded-2xl border border-auth-line bg-brand-mist p-5 text-left sm:mt-8 sm:p-6">
        <h2 className="text-lg font-bold">Ringkasan pembayaran</h2>
        <dl className="my-4 space-y-3 border-y border-auth-line py-4 text-sm text-brand-muted sm:text-base">
          <SummaryRow label="Template">
            <strong className="text-auth-ink">
              {template.name}
              {template.palette && ` · ${template.palette.name}`}
            </strong>
          </SummaryRow>
          <SummaryRow label="Pesanan">
            <strong className="text-auth-ink">
              {checkoutReference(invitation.id)}
            </strong>
          </SummaryRow>
          <SummaryRow label="Metode">
            <strong className="text-auth-ink">QRIS</strong>
          </SummaryRow>
        </dl>
        <dl className="font-bold">
          <SummaryRow label="Total simulasi">
            <strong className="text-2xl">{formatRupiah(template.price)}</strong>
          </SummaryRow>
        </dl>
      </div>
      <Button asChild className={`${primary} mt-7`}>
        <Link href={`/editor/${invitation.id}`}>
          Lanjut ke editor
          <ArrowRightIcon className="absolute right-4 size-5" />
        </Link>
      </Button>
      <Button
        asChild
        variant="link"
        className="mt-3 font-bold text-auth-accent"
      >
        <Link href="/account#undangan">Lihat undangan saya</Link>
      </Button>
    </section>
  );
}
