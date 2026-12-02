export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-12 flex items-center gap-4 text-yellow-700 sm:mx-16"
    >
      <span className="flex-1 border-t" />
      <span className="grid size-4 place-items-center rounded-full border border-current after:size-2 after:rounded-full after:bg-current" />
      <span className="flex-1 border-t" />
    </div>
  );
}
