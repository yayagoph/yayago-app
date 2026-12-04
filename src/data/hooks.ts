"use client";

import { useSyncExternalStore } from "react";
import { localRepository } from "./localRepository";
import type { YayagoRepository } from "./repository";

// Swap this binding to change the data source for the whole app.
export const repository: YayagoRepository = localRepository;

const subscribe = (l: () => void) => repository.subscribe(l);
const NOT_LOADED = undefined;

/**
 * Reads stored data. Returns `undefined` during server render and hydration
 * (localStorage isn't available yet), then the real value.
 */
function useStored<T>(read: () => T): T | undefined {
  return useSyncExternalStore(subscribe, read, () => NOT_LOADED);
}

export function useFamilyProfile() {
  return useStored(repository.getFamilyProfile);
}

export function useWelcomeSeen() {
  return useStored(repository.hasSeenWelcome);
}

export function useFavoriteIds() {
  return useStored(repository.getFavoriteIds) ?? [];
}

export function useBookings() {
  return useStored(repository.getBookings);
}
