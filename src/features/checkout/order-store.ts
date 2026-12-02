"use client";

import { useSyncExternalStore } from "react";
import { isInvitationId } from "@/src/features/invitations/registration";
import type { CheckoutOrder } from "./model";

const changeEvent = "vissora-checkout-changed";

function orderKey(slug: string) {
  return `vissora-checkout:${slug}`;
}

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useCheckoutOrder(
  slug: string,
): CheckoutOrder | null | undefined {
  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.sessionStorage.getItem(orderKey(slug));
      } catch {
        return null;
      }
    },
    () => undefined,
  );

  if (snapshot === undefined) return undefined;
  if (!snapshot) return null;

  try {
    const order = JSON.parse(snapshot);
    if (
      typeof order?.id === "string" &&
      (order.invitationId === undefined ||
        (typeof order.invitationId === "string" &&
          isInvitationId(order.invitationId))) &&
      Array.isArray(order.names) &&
      order.names.length === 2 &&
      order.names.every((name: unknown) => typeof name === "string") &&
      Number.isFinite(order.expiresAt) &&
      (order.status === "pending" || order.status === "paid")
    ) {
      return order as CheckoutOrder;
    }
  } catch {
    // A malformed session is treated as a new checkout.
  }
  return null;
}

export function saveCheckoutOrder(slug: string, order: CheckoutOrder) {
  try {
    window.sessionStorage.setItem(orderKey(slug), JSON.stringify(order));
    window.dispatchEvent(new Event(changeEvent));
    return true;
  } catch {
    return false;
  }
}
