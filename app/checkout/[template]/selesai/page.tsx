import { getAccountProfile } from "@/lib/auth/account";
import { CheckoutComplete } from "@/src/features/checkout/checkout-pages";
import { isInvitationId } from "@/src/features/invitations/registration";
import { undanganUserService } from "@/src/services/undangan-user";

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ template: string }>;
  searchParams: Promise<{ invitation?: string | string[] }>;
}) {
  const [{ template }, { invitation }] = await Promise.all([
    params,
    searchParams,
  ]);
  if (
    typeof invitation !== "string" ||
    !isInvitationId(invitation) ||
    !(await getAccountProfile())
  ) {
    return <CheckoutComplete invitation={null} />;
  }

  const saved = await undanganUserService.get(invitation);
  return (
    <CheckoutComplete
      invitation={
        saved?.id_template === template
          ? { id: saved.id, names: saved.mempelai }
          : null
      }
    />
  );
}
