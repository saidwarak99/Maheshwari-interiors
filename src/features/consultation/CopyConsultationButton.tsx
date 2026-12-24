"use client";

import { useState } from "react";

export interface CopyConsultationButtonProps {
  message: string;
}

/**
 * Accessible clipboard helper allowing customers to copy their prepared consultation
 * note even on devices without a configured WhatsApp or mail client.
 */
export function CopyConsultationButton({ message }: CopyConsultationButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(message);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // Fallback when clipboard permission is unavailable
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] transition-colors hover:border-[var(--miw-ink)]"
    >
      {copied ? "Copied message" : "Copy message"}
    </button>
  );
}
