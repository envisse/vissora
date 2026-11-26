import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { AppBar } from "@/src/components/layout/app-bar";
import { BottomBar } from "@/src/components/layout/bottom-bar";
import { getAccountProfile } from "@/lib/auth/account";

export default async function AccountLayout({
  children,
}: {
  children: ReactNode;
}) {
  const profile = await getAccountProfile();
  if (!profile) redirect("/login");

  return (
    <div
      lang="id"
      className="flex min-h-svh flex-col bg-brand-page font-sans text-brand-ink"
    >
      <AppBar profile={profile} />
      <div aria-hidden="true" className="h-24 shrink-0 bg-brand-mist sm:h-28" />
      <main className="flex-1">{children}</main>
      <BottomBar />
    </div>
  );
}
