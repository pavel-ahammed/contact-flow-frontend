"use client";

import { CommandPaletteProvider } from "@/components/shared/command-palette";
import { DemoStateProvider } from "./demo-state-provider";
import { SessionProvider } from "./session-provider";
import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "./toast-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SessionProvider>
        <DemoStateProvider>
          <ToastProvider>
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
          </ToastProvider>
        </DemoStateProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}
