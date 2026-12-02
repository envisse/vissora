export const maxPartnerNameLength = 80;
export const coupleNameSeparator = " & ";

export function readPartnerName(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null;
  const name = value.trim().replace(/\s+/g, " ");
  return name &&
    name.length <= maxPartnerNameLength &&
    !name.includes(coupleNameSeparator)
    ? name
    : null;
}

export function isInvitationId(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value,
  );
}
