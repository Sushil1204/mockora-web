import type { ReactNode } from "react";

export function ImmersiveShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-background">
      {children}
    </div>
  );
}
