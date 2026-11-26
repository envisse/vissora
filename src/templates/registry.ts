import { SereneVows } from "@/src/components/template/serene_vows";
import type { InvitationData } from "@/src/features/invitations/types";

import { config } from "./serene-vows/v1/config";
import { demo } from "./serene-vows/v1/demo";
import { schema } from "./serene-vows/v1/schema";
import type { TemplateDefinition } from "./types";

const templateRegistry: readonly TemplateDefinition<InvitationData>[] = [
  { config, demo, schema, Template: SereneVows },
];

export function getTemplate(slug: string, version: string) {
  return templateRegistry.find(
    ({ config }) => config.slug === slug && config.version === version,
  );
}
