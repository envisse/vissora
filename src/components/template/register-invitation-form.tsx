"use client";

import Link from "next/link";
import { useActionState, useId, useState } from "react";

import {
  registerInvitation,
  type RegisterInvitationState,
} from "@/src/features/invitations/actions";
import { maxPartnerNameLength } from "@/src/features/invitations/registration";
import { Button } from "@/src/components/ui/button";
import { TextField } from "@/src/components/ui/text-field";

const initialState: RegisterInvitationState = {};
const inputStyle =
  "h-11 rounded-xl border-auth-line bg-white px-4 text-auth-ink placeholder:text-auth-placeholder focus-visible:ring-auth-accent sm:text-base";
const primaryButtonStyle =
  "h-11 rounded-xl bg-auth-accent text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent";

export function RegisterInvitationForm({
  slug,
  id,
  onCancel,
}: {
  slug: string;
  id: string;
  onCancel: () => void;
}) {
  const [state, action, pending] = useActionState(
    registerInvitation.bind(null, slug),
    initialState,
  );
  const [bride, setBride] = useState("");
  const [groom, setGroom] = useState("");
  const brideId = useId();
  const groomId = useId();

  return (
    <form
      action={action}
      className="mt-5 space-y-4"
      onKeyDown={(event) => {
        if (pending && event.key === "Escape") event.preventDefault();
      }}
    >
      <input type="hidden" name="invitationId" value={id} />
      <TextField
        id={brideId}
        name="bride"
        label="Nama mempelai perempuan"
        placeholder="Contoh: Alya"
        value={bride}
        onChange={(event) => setBride(event.target.value)}
        autoFocus
        required
        maxLength={maxPartnerNameLength}
        readOnly={pending}
        className={inputStyle}
      />
      <TextField
        id={groomId}
        name="groom"
        label="Nama mempelai laki-laki"
        placeholder="Contoh: Raka"
        value={groom}
        onChange={(event) => setGroom(event.target.value)}
        required
        maxLength={maxPartnerNameLength}
        readOnly={pending}
        className={inputStyle}
      />
      {state.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <div className="grid grid-cols-2 gap-2 pt-2">
        <Button
          type="button"
          disabled={pending}
          variant="outline"
          onClick={onCancel}
          className="h-11 rounded-xl border-auth-line bg-white text-auth-ink hover:bg-auth-line/30 hover:text-auth-ink focus-visible:ring-auth-accent"
        >
          Batal
        </Button>
        {state.requiresLogin ? (
          <Button asChild className={primaryButtonStyle}>
            <Link href="/login">Masuk</Link>
          </Button>
        ) : (
          <Button
            type="submit"
            loading={pending}
            loadingText="Menyimpan…"
            className={primaryButtonStyle}
          >
            Tambah undangan
          </Button>
        )}
      </div>
    </form>
  );
}
