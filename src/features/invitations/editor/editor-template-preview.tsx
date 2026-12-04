"use client";

import dynamic from "next/dynamic";
import { type ComponentType, useEffect, useState } from "react";

import type { TemplateProps } from "@/src/templates/types";

import {
  emptyPreviewCouple,
  isPreviewCouple,
  previewCouple,
  previewReady,
  type PreviewCouple,
  withPreviewNames,
} from "./preview-couple";

type CoupleData = {
  bride: { name: string };
  groom: { name: string };
};

function renderWithCouple<Data extends CoupleData>(
  Template: ComponentType<TemplateProps<Data>>,
  base: Data,
) {
  return function Preview({ couple }: { couple: PreviewCouple }) {
    return (
      <Template
        data={{
          ...base,
          bride: withPreviewNames(base.bride, couple.bride, "Mempelai wanita"),
          groom: withPreviewNames(base.groom, couple.groom, "Mempelai pria"),
        }}
      />
    );
  };
}

const previews: Record<string, ComponentType<{ couple: PreviewCouple }>> = {
  "serene-vows": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/serene-vows/Template"),
      import("@/src/components/minimalis/serene-vows/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "ivory-letter": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/ivory-letter/Template"),
      import("@/src/components/minimalis/ivory-letter/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "jeda-di-kota": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/jeda-di-kota/Template"),
      import("@/src/components/minimalis/jeda-di-kota/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  kitetsu: dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/kitetsu/Template"),
      import("@/src/components/minimalis/kitetsu/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  cakrawala: dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/cakrawala/Template"),
      import("@/src/components/minimalis/cakrawala/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  teduh: dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/teduh/Template"),
      import("@/src/components/minimalis/teduh/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  lirih: dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/lirih/Template"),
      import("@/src/components/minimalis/lirih/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  midnight: dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/minimalis/midnight/Template"),
      import("@/src/components/minimalis/midnight/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "spring-reverie": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/floral/spring-reverie/Template"),
      import("@/src/components/floral/spring-reverie/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "under-the-sakura": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/floral/under-the-sakura/Template"),
      import("@/src/components/floral/under-the-sakura/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  wildflower: dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/floral/wildflower/Template"),
      import("@/src/components/floral/wildflower/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "gapura-senja": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/tradisional/gapura-senja/Template"),
      import("@/src/components/tradisional/gapura-senja/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "laras-keraton": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/tradisional/laras-keraton/Template"),
      import("@/src/components/tradisional/laras-keraton/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
  "the-red-silk-vow": dynamic(async () => {
    const [{ Template }, { demo }] = await Promise.all([
      import("@/src/components/tradisional/the-red-silk-vow/Template"),
      import("@/src/components/tradisional/the-red-silk-vow/demo"),
    ]);
    return renderWithCouple(Template, demo);
  }),
};

export function EditorTemplatePreview({ slug }: { slug: string }) {
  const [couple, setCouple] = useState(emptyPreviewCouple);

  useEffect(() => {
    const parent = window.parent;
    if (parent === window) return;

    function updateCouple(event: MessageEvent) {
      if (event.origin !== window.location.origin || event.source !== parent)
        return;
      if (
        event.data?.type === previewCouple &&
        isPreviewCouple(event.data.couple)
      ) {
        setCouple(event.data.couple);
      }
    }

    window.addEventListener("message", updateCouple);
    parent.postMessage(previewReady, window.location.origin);
    return () => window.removeEventListener("message", updateCouple);
  }, []);

  const Preview = Object.hasOwn(previews, slug) ? previews[slug] : undefined;
  return Preview ? <Preview couple={couple} /> : null;
}
