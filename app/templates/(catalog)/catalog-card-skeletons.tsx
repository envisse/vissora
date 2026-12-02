import { cn } from "@/lib/utils";
import { Skeleton } from "@/src/components/ui/skeleton";

const placeholderCards = [1, 2, 3, 4];

export function CatalogCardSkeletons({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5",
        className,
      )}
    >
      {placeholderCards.map((card) => (
        <div
          key={card}
          className="rounded-2xl border border-brand-line bg-white p-2"
        >
          <Skeleton className="aspect-11/10 rounded-xl bg-brand-mist" />
          <div className="px-2 pt-2 pb-1">
            <Skeleton className="h-6 w-1/2 bg-brand-ice" />
            <Skeleton className="mt-1 h-5 w-3/4 bg-brand-mist" />
            <div className="flex items-center justify-between gap-2 pt-2">
              <Skeleton className="h-6 w-1/3 bg-brand-ice" />
              <Skeleton className="h-4 w-1/5 bg-brand-mist" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
