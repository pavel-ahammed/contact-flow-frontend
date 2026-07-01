"use client";

import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) setValue(JSON.parse(raw) as T);
    } catch {
      // ignore malformed storage
    }
    setMounted(true);
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // ignore quota errors
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, update, mounted] as const;
}

/** A persisted set of string ids — used for saved projects, read notifications, etc. */
export function usePersistentSet(key: string) {
  const [ids, setIds, mounted] = useLocalStorage<string[]>(key, []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);
  const toggle = useCallback(
    (id: string) =>
      setIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      ),
    [setIds],
  );
  const add = useCallback(
    (id: string) =>
      setIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [setIds],
  );

  return { ids, has, toggle, add, mounted };
}
