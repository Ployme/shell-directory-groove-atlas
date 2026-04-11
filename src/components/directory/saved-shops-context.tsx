"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const STORAGE_KEY = "groove:saved-shops";
const CHANGE_EVENT = "groove:saved-shops:change";

interface SavedShopsContextValue {
  savedIds: ReadonlySet<string>;
  savedCount: number;
  isSaved: (shopId: string) => boolean;
  toggleSaved: (shopId: string) => void;
  clearAll: () => void;
}

const SavedShopsContext = createContext<SavedShopsContextValue | null>(null);

function readRaw(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function writeRaw(value: string): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Storage may be unavailable in some browsers / privacy modes.
  }
}

function parseRaw(raw: string): Set<string> {
  if (!raw) return new Set();
  try {
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((x): x is string => typeof x === "string"));
  } catch {
    return new Set();
  }
}

function subscribe(callback: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getServerSnapshot(): string {
  return "";
}

export function SavedShopsProvider({ children }: { children: React.ReactNode }) {
  // useSyncExternalStore handles SSR correctly via getServerSnapshot —
  // first render is empty on both server and client, then it switches to
  // the localStorage value after hydration.
  const raw = useSyncExternalStore(subscribe, readRaw, getServerSnapshot);
  const savedIds = useMemo(() => parseRaw(raw), [raw]);

  const isSaved = useCallback(
    (shopId: string) => savedIds.has(shopId),
    [savedIds]
  );

  const toggleSaved = useCallback(
    (shopId: string) => {
      const next = new Set(savedIds);
      if (next.has(shopId)) next.delete(shopId);
      else next.add(shopId);
      writeRaw(JSON.stringify([...next]));
    },
    [savedIds]
  );

  const clearAll = useCallback(() => {
    writeRaw("[]");
  }, []);

  const value = useMemo<SavedShopsContextValue>(
    () => ({
      savedIds,
      savedCount: savedIds.size,
      isSaved,
      toggleSaved,
      clearAll,
    }),
    [savedIds, isSaved, toggleSaved, clearAll]
  );

  return (
    <SavedShopsContext.Provider value={value}>
      {children}
    </SavedShopsContext.Provider>
  );
}

export function useSavedShops(): SavedShopsContextValue {
  const ctx = useContext(SavedShopsContext);
  if (!ctx) {
    throw new Error("useSavedShops must be used inside <SavedShopsProvider>");
  }
  return ctx;
}
