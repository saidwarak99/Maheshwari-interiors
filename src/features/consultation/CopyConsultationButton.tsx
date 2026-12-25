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
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
        setStatus("copied");
        setTimeout(() => setStatus("idle"), 2600);
        return;
      }
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className="inline-flex min-h-[44px] items-center justify-center border border-[#151513]/35 bg-transparent px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] transition-colors hover:border-[var(--miw-ink)] hover:bg-[var(--miw-ink)] hover:text-[var(--miw-ivory)]"
    >
      {status === "copied"
        ? "Copied message"
        : status === "error"
          ? "Select text to copy"
          : "Copy message"}
    </button>
  );
}
