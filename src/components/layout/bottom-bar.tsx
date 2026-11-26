import Link from "next/link";

import { cn } from "@/lib/utils";

type FooterItem = { label: string; href?: string };

type BottomBarProps = {
  columns?: readonly { title: string; items: readonly FooterItem[] }[];
  policies?: readonly FooterItem[];
  className?: string;
};

const footerColumns = [
  {
    title: "Jelajahi",
    items: [
      { label: "Tentang Vissora", href: "/#kenalan" },
      { label: "Pilihan tema", href: "/#tema" },
      { label: "Paket & harga", href: "/#harga" },
    ],
  },
  {
    title: "Butuh teman ngobrol?",
    items: [{ label: "Hubungi kami" }, { label: "Pertanyaan umum" }],
  },
  {
    title: "Ikuti ceritanya",
    items: [{ label: "Instagram" }, { label: "TikTok" }],
  },
] satisfies NonNullable<BottomBarProps["columns"]>;

const footerPolicies = [
  { label: "Privasi" },
  { label: "Syarat & ketentuan" },
] satisfies FooterItem[];

const footerLinkClass =
  "rounded-sm hover:text-brand-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-safe:transition-colors motion-safe:duration-200";

export function BottomBar({
  columns = footerColumns,
  policies = footerPolicies,
  className,
}: BottomBarProps) {
  return (
    <footer
      className={cn("bg-brand-page font-sans text-brand-muted", className)}
    >
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-7 sm:px-8 lg:px-5 lg:pt-20">
        <div className="grid gap-9 md:grid-cols-[1.1fr_2fr] lg:grid-cols-[1.5fr_2fr]">
          <div>
            <Link
              href="/"
              className="inline-block rounded-sm text-4xl font-bold tracking-tight text-brand-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
            >
              vissora
            </Link>
            <p className="mt-4 max-w-44 text-sm leading-relaxed">
              Tempat cerita bahagia kalian dimulai.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="text-sm font-bold text-brand-ink">
                  {column.title}
                </h2>
                <ul className="mt-4 grid gap-3 text-sm">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <Link href={item.href} className={footerLinkClass}>
                          {item.label}
                        </Link>
                      ) : (
                        item.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-brand-line pt-7 text-xs sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <p>
            © {new Date().getFullYear()} Vissora. Dibuat untuk cerita yang
            berarti.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 sm:gap-x-16">
            {policies.map((item) => (
              <li key={item.label}>
                {item.href ? (
                  <Link href={item.href} className={footerLinkClass}>
                    {item.label}
                  </Link>
                ) : (
                  item.label
                )}
              </li>
            ))}
          </ul>
        </div>

        <p lang="en" className="mt-9 text-center text-xs uppercase">
          A little sky, a lot of love.
        </p>
      </div>
    </footer>
  );
}
