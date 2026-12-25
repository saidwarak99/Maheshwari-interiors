"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { ServiceItem } from "@content/types";
import { cn } from "@lib/cn";
import { CopyConsultationButton } from "./CopyConsultationButton";
import { buildQuickWhatsAppUrl, validateConsultationDraft } from "./index";

export interface ConsultationWorkbenchProps {
  brandName: string;
  initialMessage: string;
  emailSubjectBase: string;
  primaryWhatsapp: string | null;
  secondaryWhatsapp: string | null;
  emailAddress: string | null;
  services: ServiceItem[];
  preselectedServiceSlug: string | null;
}

/**
 * Accessible local draft builder for /consultation.
 * Allows optional personalisation of the WhatsApp / email draft with zero
 * backend submission, zero storage, and immediate one-click handoff.
 */
export function ConsultationWorkbench({
  brandName,
  initialMessage,
  emailSubjectBase,
  primaryWhatsapp,
  secondaryWhatsapp,
  emailAddress,
  services,
  preselectedServiceSlug,
}: ConsultationWorkbenchProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(
    preselectedServiceSlug ?? ""
  );
  const [requirements, setRequirements] = useState("");
  const [validationErrors, setValidationErrors] = useState<
    Partial<Record<"name" | "contact" | "location" | "requirements", string>>
  >({});
  const [validatedNote, setValidatedNote] = useState(false);

  const hasCustomFields = Boolean(
    name.trim() ||
      contact.trim() ||
      location.trim() ||
      requirements.trim() ||
      (!preselectedServiceSlug && selectedServiceSlug)
  );

  const liveMessage = useMemo(() => {
    if (!hasCustomFields) return initialMessage;

    const lines = [initialMessage];
    const matchedService = services.find((s) => s.slug === selectedServiceSlug);
    if (!preselectedServiceSlug && matchedService) {
      lines.push(`Discipline: ${matchedService.title}`);
    }
    if (name.trim()) lines.push(`Name: ${name.trim()}`);
    if (contact.trim()) lines.push(`Contact: ${contact.trim()}`);
    if (location.trim()) lines.push(`Location: ${location.trim()}`);
    if (requirements.trim()) lines.push(`Project Notes: ${requirements.trim()}`);
    return lines.join("\n");
  }, [
    contact,
    hasCustomFields,
    initialMessage,
    location,
    name,
    preselectedServiceSlug,
    requirements,
    selectedServiceSlug,
    services,
  ]);

  const primaryWaHref = buildQuickWhatsAppUrl(primaryWhatsapp, liveMessage);
  const secondaryWaHref = buildQuickWhatsAppUrl(secondaryWhatsapp, liveMessage);
  const emailHref = emailAddress
    ? `mailto:${emailAddress}?subject=${encodeURIComponent(emailSubjectBase)}&body=${encodeURIComponent(liveMessage)}`
    : null;

  const handleValidateDraft = (event: FormEvent) => {
    event.preventDefault();
    const res = validateConsultationDraft({
      name,
      contact,
      location,
      requirements,
    });
    setValidationErrors(res.errors);
    setValidatedNote(res.valid);
  };

  return (
    <div className="miw-grid items-start gap-y-10">
      {/* Left: Optional Local Draft Customiser */}
      <form
        noValidate
        onSubmit={handleValidateDraft}
        className="col-span-4 space-y-5 border border-[var(--surface-border)] bg-[var(--surface-elevated)]/55 p-6 md:col-span-8 md:p-8 lg:col-span-6"
      >
        <div className="space-y-1 border-b border-[var(--surface-border)] pb-4">
          <p className="miw-eyebrow">Optional Draft Details</p>
          <p className="text-xs text-[var(--surface-fg-muted)]">
            Adding details updates your message preview locally. Nothing is submitted or stored.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm">
            <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--surface-fg-muted)]">
              Your Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setValidatedNote(false);
              }}
              placeholder="Optional"
              aria-invalid={Boolean(validationErrors.name)}
              aria-describedby={validationErrors.name ? "err-name" : undefined}
              className={cn(
                "min-h-[44px] w-full border bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm text-[var(--surface-fg)] transition-colors focus:border-[#151513] focus:outline-none focus:ring-1 focus:ring-[#151513]",
                validationErrors.name ? "border-red-700" : "border-[var(--surface-border)]"
              )}
            />
            {validationErrors.name ? (
              <span id="err-name" className="block text-xs text-red-700">
                {validationErrors.name}
              </span>
            ) : null}
          </label>

          <label className="space-y-1.5 text-sm">
            <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--surface-fg-muted)]">
              Phone or Email
            </span>
            <input
              type="text"
              value={contact}
              onChange={(e) => {
                setContact(e.target.value);
                setValidatedNote(false);
              }}
              placeholder="Optional"
              aria-invalid={Boolean(validationErrors.contact)}
              aria-describedby={validationErrors.contact ? "err-contact" : undefined}
              className={cn(
                "min-h-[44px] w-full border bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm text-[var(--surface-fg)] transition-colors focus:border-[#151513] focus:outline-none focus:ring-1 focus:ring-[#151513]",
                validationErrors.contact ? "border-red-700" : "border-[var(--surface-border)]"
              )}
            />
            {validationErrors.contact ? (
              <span id="err-contact" className="block text-xs text-red-700">
                {validationErrors.contact}
              </span>
            ) : null}
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-sm">
            <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--surface-fg-muted)]">
              City / Neighbourhood
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setValidatedNote(false);
              }}
              placeholder="e.g. Hyderabad"
              aria-invalid={Boolean(validationErrors.location)}
              aria-describedby={validationErrors.location ? "err-location" : undefined}
              className={cn(
                "min-h-[44px] w-full border bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm text-[var(--surface-fg)] transition-colors focus:border-[#151513] focus:outline-none focus:ring-1 focus:ring-[#151513]",
                validationErrors.location ? "border-red-700" : "border-[var(--surface-border)]"
              )}
            />
            {validationErrors.location ? (
              <span id="err-location" className="block text-xs text-red-700">
                {validationErrors.location}
              </span>
            ) : null}
          </label>

          {!preselectedServiceSlug ? (
            <label className="space-y-1.5 text-sm">
              <span className="block text-xs font-medium uppercase tracking-[0.12em] text-[var(--surface-fg-muted)]">
                Service Discipline
              </span>
              <select
                value={selectedServiceSlug}
                onChange={(e) => setSelectedServiceSlug(e.target.value)}
                className="min-h-[44px] w-full border border-[var(--surface-border)] bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm text-[var(--surface-fg)]"
              >
                <option value="">Select discipline (optional)</option>
                {services.map((srv) => (
                  <option key={srv.id} value={srv.slug}>
                    {srv.slug === "office" ? "Workplace Interiors (Office)" : srv.title}
                  </option>
                ))}
              </select>
            </label>
          ) : null}
        </div>

        <label className="block space-y-1.5 text-sm">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--surface-fg-muted)]">
              Project Notes
            </span>
            <span className="text-[11px] tabular-nums text-[var(--surface-fg-muted)]">
              {requirements.trim().length > 0 ? `${requirements.trim().length} chars` : "Optional"}
            </span>
          </div>
          <textarea
            rows={4}
            value={requirements}
            onChange={(e) => {
              setRequirements(e.target.value);
              setValidatedNote(false);
            }}
            placeholder="Share room type, approximate timeline, or goals for your space..."
            aria-invalid={Boolean(validationErrors.requirements)}
            aria-describedby={validationErrors.requirements ? "err-req" : undefined}
            className={cn(
              "w-full border bg-[var(--surface-bg)] px-3.5 py-2.5 text-sm text-[var(--surface-fg)] transition-colors focus:border-[#151513] focus:outline-none focus:ring-1 focus:ring-[#151513]",
              validationErrors.requirements ? "border-red-700" : "border-[var(--surface-border)]"
            )}
          />
          {validationErrors.requirements ? (
            <span id="err-req" className="block text-xs text-red-700">
              {validationErrors.requirements}
            </span>
          ) : null}
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center border border-[var(--miw-ink)] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ink)] transition-colors hover:bg-[var(--miw-ink)] hover:text-[var(--miw-ivory)]"
          >
            Check draft details
          </button>
          {validatedNote ? (
            <span role="status" className="text-xs font-medium text-[#35332F]">
              Draft looks ready to send via WhatsApp or email.
            </span>
          ) : null}
        </div>
      </form>

      {/* Right: Live Message Preview & Verified Handoff Actions */}
      <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-6 lg:pl-6">
        <div className="space-y-4 border-y border-[var(--surface-border)] py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="miw-eyebrow">Prepared Message Preview</p>
            <CopyConsultationButton message={liveMessage} />
          </div>
          <p className="break-words [overflow-wrap:anywhere] whitespace-pre-line font-sans text-sm leading-relaxed text-[var(--surface-fg)] md:text-base">
            {liveMessage}
          </p>
        </div>

        <div className="space-y-3">
          <p className="miw-eyebrow">Send Draft to {brandName}</p>
          <p className="text-xs text-[var(--surface-fg-muted)]">
            Opening WhatsApp or your email app lets you review and send directly—nothing is sent
            automatically.
          </p>

          <div className="flex flex-col gap-3 pt-1">
            {primaryWaHref && primaryWhatsapp ? (
              <a
                href={primaryWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] w-full items-center justify-center border border-[var(--miw-ink)] bg-[var(--miw-ink)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--miw-ivory)] transition-colors hover:bg-transparent hover:text-[var(--miw-ink)] sm:w-auto sm:justify-start"
              >
                <span className="inline-flex items-center gap-2">
                  <span>Open WhatsApp Draft ({primaryWhatsapp})</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </span>
              </a>
            ) : null}

            {secondaryWaHref && secondaryWhatsapp ? (
              <a
                href={secondaryWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center border border-[var(--surface-border)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--surface-fg)] transition-colors hover:border-[var(--miw-ink)] sm:w-auto sm:justify-start"
              >
                Alternative WhatsApp ({secondaryWhatsapp}) &rarr;
              </a>
            ) : null}

            {emailHref && emailAddress ? (
              <a
                href={emailHref}
                className="inline-flex min-h-[44px] w-full items-center justify-center border border-[var(--surface-border)] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[var(--surface-fg)] transition-colors hover:border-[var(--miw-ink)] sm:w-auto sm:justify-start"
              >
                Open Email Draft ({emailAddress}) &rarr;
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
