import { createElement } from "react";

import { config as springConfig } from "@/src/components/floral/spring-reverie/config";
import { demo as springDemo } from "@/src/components/floral/spring-reverie/demo";
import { SpringReveriePreviewCard } from "@/src/components/floral/spring-reverie/preview-card";
import {
  formSchema as springFormSchema,
  schema as springSchema,
} from "@/src/components/floral/spring-reverie/schema";
import { Template as SpringReverie } from "@/src/components/floral/spring-reverie/Template";
import { config as sakuraConfig } from "@/src/components/floral/under-the-sakura/config";
import { demo as sakuraDemo } from "@/src/components/floral/under-the-sakura/demo";
import { SakuraPreviewCard } from "@/src/components/floral/under-the-sakura/preview-card";
import {
  formSchema as sakuraFormSchema,
  schema as sakuraSchema,
} from "@/src/components/floral/under-the-sakura/schema";
import { Template as Sakura } from "@/src/components/floral/under-the-sakura/Template";
import { config as wildflowerConfig } from "@/src/components/floral/wildflower/config";
import { demo as wildflowerDemo } from "@/src/components/floral/wildflower/demo";
import { WildflowerPreviewCard } from "@/src/components/floral/wildflower/preview-card";
import {
  formSchema as wildflowerFormSchema,
  schema as wildflowerSchema,
} from "@/src/components/floral/wildflower/schema";
import { Template as Wildflower } from "@/src/components/floral/wildflower/Template";
import {
  Template as Cakrawala,
  CakrawalaPreviewCard,
  config as cakrawalaConfig,
  demo as cakrawalaDemo,
  formSchema as cakrawalaFormSchema,
  schema as cakrawalaSchema,
} from "@/src/components/minimalis/cakrawala";
import {
  Template as IvoryLetter,
  IvoryLetterPreviewCard,
  config as ivoryConfig,
  demo as ivoryDemo,
  formSchema as ivoryFormSchema,
  schema as ivorySchema,
} from "@/src/components/minimalis/ivory-letter";
import { config as jedaConfig } from "@/src/components/minimalis/jeda-di-kota/config";
import { demo as jedaDemo } from "@/src/components/minimalis/jeda-di-kota/demo";
import { JedaDiKotaPreviewCard } from "@/src/components/minimalis/jeda-di-kota/preview-card";
import {
  formSchema as jedaFormSchema,
  schema as jedaSchema,
} from "@/src/components/minimalis/jeda-di-kota/schema";
import { Template as JedaDiKota } from "@/src/components/minimalis/jeda-di-kota/Template";
import {
  Template as Kitetsu,
  KitetsuPreviewCard,
  config as kitetsuConfig,
  demo as kitetsuDemo,
  formSchema as kitetsuFormSchema,
  schema as kitetsuSchema,
} from "@/src/components/minimalis/kitetsu";
import {
  Template as Lirih,
  LirihPreviewCard,
  config as lirihConfig,
  demo as lirihDemo,
  formSchema as lirihFormSchema,
  schema as lirihSchema,
} from "@/src/components/minimalis/lirih";
import { config as midnightConfig } from "@/src/components/minimalis/midnight/config";
import { demo as midnightDemo } from "@/src/components/minimalis/midnight/demo";
import { MidnightPreviewCard } from "@/src/components/minimalis/midnight/preview-card";
import {
  formSchema as midnightFormSchema,
  schema as midnightSchema,
} from "@/src/components/minimalis/midnight/schema";
import { Template as Midnight } from "@/src/components/minimalis/midnight/Template";
import {
  Template as Teduh,
  TeduhPreviewCard,
  config as teduhConfig,
  demo as teduhDemo,
  formSchema as teduhFormSchema,
  schema as teduhSchema,
} from "@/src/components/minimalis/teduh";
import { Template as SereneVows } from "@/src/components/minimalis/serene-vows/Template";
import { SereneVowsPreviewCard } from "@/src/components/minimalis/serene-vows/preview-card";
import { config as sereneConfig } from "@/src/components/minimalis/serene-vows/config";
import { demo as sereneDemo } from "@/src/components/minimalis/serene-vows/demo";
import {
  formSchema as sereneFormSchema,
  schema as sereneSchema,
} from "@/src/components/minimalis/serene-vows/schema";
import { config as gapuraConfig } from "@/src/components/tradisional/gapura-senja/config";
import { demo as gapuraDemo } from "@/src/components/tradisional/gapura-senja/demo";
import { GapuraSenjaPreviewCard } from "@/src/components/tradisional/gapura-senja/preview-card";
import {
  formSchema as gapuraFormSchema,
  schema as gapuraSchema,
} from "@/src/components/tradisional/gapura-senja/schema";
import { Template as GapuraSenja } from "@/src/components/tradisional/gapura-senja/Template";
import { config as larasConfig } from "@/src/components/tradisional/laras-keraton/config";
import { demo as larasDemo } from "@/src/components/tradisional/laras-keraton/demo";
import { LarasKeratonPreviewCard } from "@/src/components/tradisional/laras-keraton/preview-card";
import {
  formSchema as larasFormSchema,
  schema as larasSchema,
} from "@/src/components/tradisional/laras-keraton/schema";
import { Template as LarasKeraton } from "@/src/components/tradisional/laras-keraton/Template";

import { config as redSilkConfig } from "@/src/components/tradisional/the-red-silk-vow/config";
import { demo as redSilkDemo } from "@/src/components/tradisional/the-red-silk-vow/demo";
import { RedSilkVowPreviewCard } from "@/src/components/tradisional/the-red-silk-vow/preview-card";
import {
  formSchema as redSilkFormSchema,
  schema as redSilkSchema,
} from "@/src/components/tradisional/the-red-silk-vow/schema";
import { Template as RedSilkVow } from "@/src/components/tradisional/the-red-silk-vow/Template";

import type { TemplateCategory, TemplateDefinition } from "./types";

function defineTemplate<Data>({
  config,
  demo,
  schema,
  formSchema,
  Template,
  PreviewCard,
}: TemplateDefinition<Data>) {
  return {
    config,
    formSchema,
    PreviewCard,
    renderDemo: (guestName?: string) =>
      createElement(Template, { data: schema.parse(demo), guestName }),
  };
}

const templateRegistry = [
  defineTemplate({
    config: sereneConfig,
    demo: sereneDemo,
    schema: sereneSchema,
    formSchema: sereneFormSchema,
    Template: SereneVows,
    PreviewCard: SereneVowsPreviewCard,
  }),
  defineTemplate({
    config: ivoryConfig,
    demo: ivoryDemo,
    schema: ivorySchema,
    formSchema: ivoryFormSchema,
    Template: IvoryLetter,
    PreviewCard: IvoryLetterPreviewCard,
  }),
  defineTemplate({
    config: kitetsuConfig,
    demo: kitetsuDemo,
    schema: kitetsuSchema,
    formSchema: kitetsuFormSchema,
    Template: Kitetsu,
    PreviewCard: KitetsuPreviewCard,
  }),
  defineTemplate({
    config: jedaConfig,
    demo: jedaDemo,
    schema: jedaSchema,
    formSchema: jedaFormSchema,
    Template: JedaDiKota,
    PreviewCard: JedaDiKotaPreviewCard,
  }),
  defineTemplate({
    config: cakrawalaConfig,
    demo: cakrawalaDemo,
    schema: cakrawalaSchema,
    formSchema: cakrawalaFormSchema,
    Template: Cakrawala,
    PreviewCard: CakrawalaPreviewCard,
  }),
  defineTemplate({
    config: teduhConfig,
    demo: teduhDemo,
    schema: teduhSchema,
    formSchema: teduhFormSchema,
    Template: Teduh,
    PreviewCard: TeduhPreviewCard,
  }),
  defineTemplate({
    config: lirihConfig,
    demo: lirihDemo,
    schema: lirihSchema,
    formSchema: lirihFormSchema,
    Template: Lirih,
    PreviewCard: LirihPreviewCard,
  }),
  defineTemplate({
    config: midnightConfig,
    demo: midnightDemo,
    schema: midnightSchema,
    formSchema: midnightFormSchema,
    Template: Midnight,
    PreviewCard: MidnightPreviewCard,
  }),
  defineTemplate({
    config: larasConfig,
    demo: larasDemo,
    schema: larasSchema,
    formSchema: larasFormSchema,
    Template: LarasKeraton,
    PreviewCard: LarasKeratonPreviewCard,
  }),
  defineTemplate({
    config: wildflowerConfig,
    demo: wildflowerDemo,
    schema: wildflowerSchema,
    formSchema: wildflowerFormSchema,
    Template: Wildflower,
    PreviewCard: WildflowerPreviewCard,
  }),
  defineTemplate({
    config: sakuraConfig,
    demo: sakuraDemo,
    schema: sakuraSchema,
    formSchema: sakuraFormSchema,
    Template: Sakura,
    PreviewCard: SakuraPreviewCard,
  }),
  defineTemplate({
    config: springConfig,
    demo: springDemo,
    schema: springSchema,
    formSchema: springFormSchema,
    Template: SpringReverie,
    PreviewCard: SpringReveriePreviewCard,
  }),
  defineTemplate({
    config: redSilkConfig,
    demo: redSilkDemo,
    schema: redSilkSchema,
    formSchema: redSilkFormSchema,
    Template: RedSilkVow,
    PreviewCard: RedSilkVowPreviewCard,
  }),
  defineTemplate({
    config: gapuraConfig,
    demo: gapuraDemo,
    schema: gapuraSchema,
    formSchema: gapuraFormSchema,
    Template: GapuraSenja,
    PreviewCard: GapuraSenjaPreviewCard,
  }),
];

export function getTemplate(slug: string) {
  return templateRegistry.find(({ config }) => config.slug === slug);
}

export function getTemplatesByCategory(category: TemplateCategory) {
  return templateRegistry.filter(({ config }) => config.category === category);
}
