"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { getAccountProfile } from "@/lib/auth/account";
import { undanganUserService } from "@/src/services/undangan-user";
import { getTemplate } from "@/src/templates/registry";

import {
  coupleNameSeparator,
  isInvitationId,
  readPartnerName,
} from "./registration";

export type RegisterInvitationState = {
  error?: string;
  requiresLogin?: boolean;
};

async function saveInvitation(
  slug: string,
  formData: FormData,
): Promise<
  { invitationId: string } | { error: string; requiresLogin?: boolean }
> {
  if (!(await getAccountProfile())) {
    return {
      error: "Masuk ke Vissora untuk menyimpan undangan.",
      requiresLogin: true,
    };
  }
  if (!getTemplate(slug)) return { error: "Template ini tidak tersedia." };

  const id = formData.get("invitationId");
  const bride = readPartnerName(formData.get("bride"));
  const groom = readPartnerName(formData.get("groom"));
  if (typeof id !== "string" || !isInvitationId(id)) {
    return { error: "Buka ulang formulir untuk menambahkan undangan." };
  }
  if (!bride || !groom) {
    return {
      error: "Isi nama masing-masing mempelai dengan maksimal 80 karakter.",
    };
  }

  try {
    await undanganUserService.create(
      id,
      slug,
      bride + coupleNameSeparator + groom,
    );
  } catch {
    return { error: "Undangan belum bisa disimpan. Coba lagi." };
  }

  revalidatePath("/account");
  return { invitationId: id };
}

export async function confirmDemoPayment(slug: string, formData: FormData) {
  return saveInvitation(slug, formData);
}

export async function registerInvitation(
  slug: string,
  _state: RegisterInvitationState,
  formData: FormData,
): Promise<RegisterInvitationState> {
  const result = await saveInvitation(slug, formData);
  if ("error" in result) return result;
  redirect("/account#undangan");
}
