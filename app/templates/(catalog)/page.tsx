import type { Metadata } from "next";
import Link from "next/link";

import { getAccountProfile } from "@/lib/auth/account";
import { cn, formatRupiah } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import { MagnifyingGlassIcon } from "@/src/components/ui/heroicons";
import {
  templateCatalogHref,
  templateCategories,
  templatePrices,
} from "@/src/templates/catalog";
import { templatePriceClasses } from "@/src/templates/pricing";
import { getTemplatesByCategory } from "@/src/templates/registry";

import { CatalogCardSkeletons } from "./catalog-card-skeletons";
import { CatalogShell } from "./catalog-shell";
import { FilterPending } from "./filter-pending";

export const metadata: Metadata = {
  title: "Katalog Template Undangan | Vissora",
  description:
    "Jelajahi template undangan Vissora berdasarkan kategori tema dan harga.",
};

type FilterOption = {
  label: string;
  href: string;
  selected: boolean;
};

function CatalogFilter({
  label,
  options,
}: {
  label: string;
  options: FilterOption[];
}) {
  return (
    <nav aria-label={label} className="min-w-0">
      <p className="mb-2.5 text-sm font-semibold">{label}</p>
      <ul className="flex flex-wrap gap-2">
        {options.map(({ label, href, selected }) => (
          <li key={label}>
            <Button
              asChild
              variant="outline"
              size="sm"
              className={cn(
                "h-10 rounded-full border-brand-line bg-white px-3.5 text-brand-copy hover:border-brand-primary/45 hover:bg-brand-mist hover:text-brand-primary focus-visible:ring-brand-primary",
                selected &&
                  "border-brand-primary/55 bg-brand-ice font-semibold text-brand-primary",
              )}
            >
              <Link
                href={href}
                scroll={false}
                aria-current={selected ? "true" : undefined}
              >
                {label}
                <FilterPending />
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default async function TemplateCatalog({
  searchParams,
}: {
  searchParams: Promise<{
    kategori?: string | string[];
    harga?: string | string[];
  }>;
}) {
  const [{ kategori, harga }, profile] = await Promise.all([
    searchParams,
    getAccountProfile(),
  ]);
  const category = templateCategories.find(
    (item) => item.category === kategori,
  )?.category;
  const price = templatePrices.find((value) => String(value) === harga);
  const groups = templateCategories
    .filter((item) => !category || item.category === category)
    .map((item) => ({
      ...item,
      templates: getTemplatesByCategory(item.category).filter(
        ({ config }) => !price || config.price === price,
      ),
    }))
    .filter(({ templates }) => templates.length > 0);
  const total = groups.reduce(
    (count, { templates }) => count + templates.length,
    0,
  );

  const categoryOptions = [
    {
      label: "Semua kategori",
      href: templateCatalogHref({ price }),
      selected: !category,
    },
    ...templateCategories.map((item) => ({
      label: item.label,
      href: templateCatalogHref({ category: item.category, price }),
      selected: item.category === category,
    })),
  ];
  const priceOptions = [
    {
      label: "Semua harga",
      href: templateCatalogHref({ category }),
      selected: !price,
    },
    ...templatePrices.map((value) => ({
      label: `${templatePriceClasses[value]} · ${formatRupiah(value)}`,
      href: templateCatalogHref({ category, price: value }),
      selected: value === price,
    })),
  ];

  return (
    <CatalogShell profile={profile}>
      <div className="group/catalog">
        <section
          aria-label="Filter template"
          className="mt-7 grid gap-x-8 gap-y-5 rounded-3xl border border-brand-line bg-white p-4 sm:p-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)]"
        >
          <CatalogFilter label="Kategori tema" options={categoryOptions} />
          <CatalogFilter label="Harga" options={priceOptions} />
        </section>

        <section aria-labelledby="catalog-results-heading" className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              id="catalog-results-heading"
              className="text-base font-semibold"
              aria-live="polite"
            >
              {total} template
            </h2>
            {(category || price) && (
              <Link
                href={templateCatalogHref()}
                scroll={false}
                className="inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-brand-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
              >
                Hapus filter
                <FilterPending />
              </Link>
            )}
          </div>

          <CatalogCardSkeletons className="mt-5 hidden group-has-[[data-catalog-pending]]/catalog:grid" />
          <div className="group-has-[[data-catalog-pending]]/catalog:hidden">
            {total > 0 ? (
              <div className="mt-5 grid gap-9">
                {groups.map(({ category, label, templates }) => (
                  <section
                    key={category}
                    aria-labelledby={`catalog-${category}`}
                  >
                    <h3
                      id={`catalog-${category}`}
                      className="mb-4 text-lg font-bold"
                    >
                      {label}
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
                      {templates.map(({ config, PreviewCard }) => (
                        <PreviewCard key={config.slug} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-3xl border border-brand-line bg-white px-5 py-12 text-center">
                <MagnifyingGlassIcon
                  aria-hidden="true"
                  className="mx-auto mb-3 size-7 text-brand-primary"
                />
                <p className="font-bold">Belum ada template yang cocok</p>
                <p className="mt-1 text-sm text-brand-muted">
                  Coba pilih kategori atau harga lain.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </CatalogShell>
  );
}
