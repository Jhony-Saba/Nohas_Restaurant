
"use client";

import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const PathContext = createContext<string>("");

export function PathProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <PathContext.Provider value={pathname}>
      {children}
    </PathContext.Provider>
  );
}

export function useCurrentPath() {
  return useContext(PathContext);
}


