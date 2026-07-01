"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

interface DemoStateValue {
  savedProjects: string[];
  toggleSavedProject: (id: string) => void;
  isSavedProject: (id: string) => boolean;

  shortlisted: string[];
  toggleShortlist: (id: string) => void;
  isShortlisted: (id: string) => boolean;

  readNotifications: string[];
  markRead: (id: string) => void;
  markAllRead: (ids: string[]) => void;
  isRead: (id: string) => boolean;

  savedTalent: string[];
  toggleSavedTalent: (id: string) => void;
  isSavedTalent: (id: string) => boolean;

  mounted: boolean;
}

const DemoStateContext = createContext<DemoStateValue | null>(null);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [savedProjects, setSavedProjects, m1] = useLocalStorage<string[]>(
    "cf-saved-projects",
    ["pr-5"],
  );
  const [shortlisted, setShortlisted, m2] = useLocalStorage<string[]>(
    "cf-shortlisted",
    ["pp-1", "pp-4", "pp-8"],
  );
  const [readNotifications, setReadNotifications] = useLocalStorage<string[]>(
    "cf-read-notifs",
    [],
  );
  const [savedTalent, setSavedTalent] = useLocalStorage<string[]>(
    "cf-saved-talent",
    ["tl-2"],
  );

  const toggle = useCallback(
    (setter: typeof setSavedProjects) => (id: string) =>
      setter((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      ),
    [],
  );

  const value = useMemo<DemoStateValue>(
    () => ({
      savedProjects,
      toggleSavedProject: toggle(setSavedProjects),
      isSavedProject: (id) => savedProjects.includes(id),

      shortlisted,
      toggleShortlist: toggle(setShortlisted),
      isShortlisted: (id) => shortlisted.includes(id),

      readNotifications,
      markRead: (id) =>
        setReadNotifications((prev) =>
          prev.includes(id) ? prev : [...prev, id],
        ),
      markAllRead: (ids) =>
        setReadNotifications((prev) => Array.from(new Set([...prev, ...ids]))),
      isRead: (id) => readNotifications.includes(id),

      savedTalent,
      toggleSavedTalent: toggle(setSavedTalent),
      isSavedTalent: (id) => savedTalent.includes(id),

      mounted: m1 && m2,
    }),
    [
      savedProjects,
      shortlisted,
      readNotifications,
      savedTalent,
      toggle,
      setSavedProjects,
      setShortlisted,
      setReadNotifications,
      setSavedTalent,
      m1,
      m2,
    ],
  );

  return (
    <DemoStateContext.Provider value={value}>
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext);
  if (!ctx)
    throw new Error("useDemoState must be used within DemoStateProvider");
  return ctx;
}
