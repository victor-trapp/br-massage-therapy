"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const buildYear = new Date().getFullYear();

/** Renders the visitor's current year, so the footer never goes out of date between deploys. */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <>{year}</>;
}
