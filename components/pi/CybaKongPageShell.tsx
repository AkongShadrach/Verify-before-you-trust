import type { ReactNode } from "react";
import { CybaKongFooterContent } from "@/components/pi/CybaKongFooter";

/**
 * Shared outer glass panel for authenticated/public CybaKong workspace pages.
 * Page-specific content remains unchanged; the footer is rendered inside the
 * same continuous panel so it cannot detach during client-side navigation.
 */
export function CybaKongPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="ct-page-shell">
      <div className="ct-page-shell-content">{children}</div>
      <div className="ct-page-shell-footer-divider" aria-hidden="true" />
      <CybaKongFooterContent />
    </div>
  );
}
