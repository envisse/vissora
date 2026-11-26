import { Fragment } from "react";

import type { InvitationData } from "@/src/features/invitations/types";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";
import { SectionDivider } from "./SectionDivider";

export function HostsSection({ hosts }: { hosts: InvitationData["hosts"] }) {
  const groups = [
    { label: "Pihak Wanita", names: hosts.bride },
    { label: "Pihak Pria", names: hosts.groom },
  ].filter((group) => group.names.length);

  if (!groups.length) return null;

  return (
    <section aria-labelledby="hosts-title" className="px-4 pb-8 text-center">
      <div className="rounded-3xl border border-yellow-900 py-10">
        <Reveal>
          <h2
            id="hosts-title"
            className={cn(styles.script, "mb-4 text-4xl sm:text-5xl")}
          >
            Turut Mengundang
          </h2>
        </Reveal>
        {groups.map((group, index) => (
          <Fragment key={group.label}>
            {index > 0 && (
              <Reveal delay={200} className="my-4">
                <SectionDivider />
              </Reveal>
            )}
            <Reveal delay={100 + index * 200}>
              <div
                className={cn(styles.serif, "mx-auto max-w-64 space-y-3 px-4")}
              >
                <h3 className="text-base sm:text-lg">{group.label}</h3>
                <ul className="space-y-1 text-xs sm:text-sm">
                  {group.names.map((name, position) => (
                    <li key={`${name}-${position}`}>{name}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
