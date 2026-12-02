import type { Draft } from "./demo";

type PersonNames = Pick<Draft["bride"], "name" | "nickname">;

export type PreviewCouple = {
  bride: PersonNames;
  groom: PersonNames;
};

export const previewReady = "vissora:editor-preview-ready";
export const previewCouple = "vissora:editor-preview-couple";

export const emptyPreviewCouple: PreviewCouple = {
  bride: { name: "", nickname: "" },
  groom: { name: "", nickname: "" },
};

function isPersonNames(value: unknown): value is PersonNames {
  return (
    typeof value === "object" &&
    value !== null &&
    "name" in value &&
    typeof value.name === "string" &&
    "nickname" in value &&
    typeof value.nickname === "string"
  );
}

export function isPreviewCouple(value: unknown): value is PreviewCouple {
  return (
    typeof value === "object" &&
    value !== null &&
    "bride" in value &&
    isPersonNames(value.bride) &&
    "groom" in value &&
    isPersonNames(value.groom)
  );
}

export function withPreviewNames<Person extends { name: string }>(
  person: Person,
  { name, nickname }: PersonNames,
  placeholder: string,
) {
  const fullName = name.trim() || nickname.trim() || placeholder;
  return { ...person, name: nickname.trim() || fullName, fullName };
}
