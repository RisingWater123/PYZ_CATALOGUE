import type { ReactNode } from "react";

export function SetupNotice({ children }: { children: ReactNode }) {
  return (
    <p className="setup-notice" role="status">
      {children}
    </p>
  );
}
