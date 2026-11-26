"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { useFormStatus } from "react-dom";

import { Button } from "@/src/components/ui/button";
import { HeartIcon, MenuIcon, XMarkIcon } from "@/src/components/ui/heroicons";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/auth/actions";

type NavigationLink = { label: string; href: string };

type Profile = { name: string; email: string };

type AppBarProps = {
  profile?: Profile | null;
  links?: readonly NavigationLink[];
  loginHref?: string;
  primaryAction?: NavigationLink;
  className?: string;
};

const landingLinks = [
  { label: "Kenalan dulu", href: "/#kenalan" },
  { label: "Pilihan tema", href: "/#tema" },
  { label: "Harga", href: "/#harga" },
  { label: "Cerita mereka", href: "/#cerita" },
] satisfies NavigationLink[];

const linkStyle =
  "rounded-sm text-sm text-brand-copy hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-safe:transition-colors motion-safe:duration-200";

const actionStyle =
  "h-12 rounded-full bg-brand-primary px-6 text-sm font-semibold text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary";

function subscribeToScroll(onScroll: () => void) {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

function readScroll() {
  return window.scrollY > 0;
}

function readServerScroll() {
  return false;
}

function SignOutButton({ className }: { className: string }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="ghost"
      loading={pending}
      loadingText="Sedang keluar…"
      className={cn(
        linkStyle,
        "h-auto w-full justify-start px-2 font-normal hover:bg-brand-mist focus-visible:ring-brand-primary",
        className,
      )}
    >
      Keluar
    </Button>
  );
}

export function AppBar({
  profile,
  links = landingLinks,
  loginHref = "/login",
  primaryAction = profile
    ? { label: "Lihat undangan", href: "/account#undangan" }
    : { label: "Buat undangan", href: "/signup" },
  className,
}: AppBarProps) {
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    readScroll,
    readServerScroll,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButton = useRef<HTMLButtonElement>(null);
  const MenuButtonIcon = menuOpen ? XMarkIcon : MenuIcon;
  const initials =
    profile?.name
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join("") ?? "";

  return (
    <header
      data-scrolled={scrolled}
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-4 font-sans motion-safe:transition-[padding-top] motion-safe:duration-300 motion-safe:ease-out sm:px-6",
        scrolled ? "pt-0" : "pt-4 sm:pt-6",
        className,
      )}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto bg-white motion-safe:transition-[top,width,max-width,border-radius,box-shadow] motion-safe:duration-300 motion-safe:ease-out",
          scrolled
            ? "top-0 w-full max-w-full rounded-none shadow-sm"
            : "top-4 w-[calc(100%_-_2rem)] max-w-7xl rounded-[3rem] shadow-none sm:top-6 sm:w-[calc(100%_-_3rem)]",
        )}
      />

      <div className="mx-auto max-w-7xl px-1">
        <div className="flex min-h-16 items-center gap-6 px-4 sm:min-h-19 sm:px-5">
          <Link
            href="/"
            className="mr-auto inline-flex shrink-0 items-center gap-2 rounded-sm text-2xl font-bold tracking-tight text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary sm:text-3xl"
            onClick={() => setMenuOpen(false)}
          >
            <HeartIcon className="size-8 text-brand-primary sm:size-10" />
            vissora
          </Link>

          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-6 lg:flex xl:gap-12"
          >
            {links.map((link) => (
              <Link key={link.href} href={link.href} className={linkStyle}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex xl:ml-8 xl:gap-8">
            {profile ? (
              <details className="group relative">
                <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full text-sm font-semibold text-brand-copy hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-safe:transition-colors motion-safe:duration-200 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-ice text-xs text-brand-primary"
                  >
                    {initials}
                  </span>
                  <span className="max-w-24 truncate">{profile.name}</span>
                </summary>
                <div className="absolute top-full right-0 mt-2 w-60 rounded-2xl border border-brand-line bg-white p-3 shadow-lg motion-safe:group-open:animate-ui-enter">
                  <p className="px-2 py-1 text-xs wrap-anywhere text-brand-muted">
                    {profile.email}
                  </p>
                  <Link
                    href="/account"
                    className={cn(linkStyle, "block px-2 py-2")}
                  >
                    Ruang kalian
                  </Link>
                  <form action={signOut}>
                    <SignOutButton className="py-2" />
                  </form>
                </div>
              </details>
            ) : (
              <Link href={loginHref} className={linkStyle}>
                Masuk
              </Link>
            )}
            <Button asChild className={actionStyle}>
              <Link href={primaryAction.href}>{primaryAction.label}</Link>
            </Button>
          </div>

          {profile && (
            <Link
              href="/account"
              aria-label={`Buka akun ${profile.name}`}
              onClick={() => setMenuOpen(false)}
              className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-ice text-xs font-bold text-brand-primary hover:bg-brand-mist focus-visible:ring-2 focus-visible:ring-brand-primary motion-safe:transition-colors motion-safe:duration-200 lg:hidden"
            >
              {initials}
            </Link>
          )}
          <Button
            ref={menuButton}
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full text-brand-ink hover:bg-brand-mist focus-visible:ring-brand-primary lg:hidden"
            aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <MenuButtonIcon className="size-6" />
          </Button>
        </div>

        <nav
          id={menuId}
          aria-label="Navigasi mobile"
          hidden={!menuOpen}
          inert={!menuOpen}
          data-ui-menu
          className="lg:hidden"
        >
          <div
            className={cn(
              "bg-white px-5 pt-2 pb-5",
              !scrolled &&
                "absolute inset-x-4 top-full mt-2 rounded-2xl border border-brand-line shadow-lg sm:inset-x-6",
            )}
          >
            <div className="grid">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(linkStyle, "px-2 py-3")}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {profile ? (
                <>
                  <Link
                    href="/account"
                    className={cn(linkStyle, "px-2 py-3")}
                    onClick={() => setMenuOpen(false)}
                  >
                    Ruang kalian · {profile.name}
                  </Link>
                  <form action={signOut}>
                    <SignOutButton className="py-3" />
                  </form>
                </>
              ) : (
                <Link
                  href={loginHref}
                  className={cn(linkStyle, "px-2 py-3")}
                  onClick={() => setMenuOpen(false)}
                >
                  Masuk
                </Link>
              )}
            </div>
            <Button asChild className={cn(actionStyle, "mt-3 w-full")}>
              <Link
                href={primaryAction.href}
                onClick={() => setMenuOpen(false)}
              >
                {primaryAction.label}
              </Link>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
