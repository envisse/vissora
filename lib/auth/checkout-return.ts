export function getCheckoutReturnPath(value: unknown): string | undefined {
  if (
    typeof value === "string" &&
    /^\/checkout\/[a-z0-9]+(?:-[a-z0-9]+)*\/qris$/.test(value)
  ) {
    return value;
  }
}
