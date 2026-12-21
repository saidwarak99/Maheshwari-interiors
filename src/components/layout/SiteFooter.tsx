import Link from "next/link";
import type { BusinessInfo, NavigationConfig } from "@content/types";
import { BrandMark } from "@components/brand/BrandMark";

export interface SiteFooterProps {
  business: BusinessInfo;
  navigation: NavigationConfig;
}

export function SiteFooter({ business, navigation }: SiteFooterProps) {
  return (
    <footer
      data-surface="ink"
      className="border-t border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--surface-fg)]"
    >
      <div className="miw-container py-16 md:py-20">
        <div className="miw-grid items-start">
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5">
            <BrandMark variant="stacked" tone="light" className="max-w-[200px]" />
            <p className="miw-measure text-sm leading-relaxed text-[var(--miw-mineral)]">
              {business.philosophy}
            </p>
            <div className="border-l border-[var(--miw-border-dark)] pl-4 text-xs leading-relaxed text-[var(--miw-taupe)]">
              <p className="font-medium uppercase tracking-[0.12em] text-[var(--miw-ivory)]">
                Verification Status
              </p>
              <p className="mt-1">
                {business.locationScope}. Official phone, email, WhatsApp destination, and social
                profiles will appear once verified by the client.
              </p>
            </div>
          </div>

          <div className="col-span-4 grid gap-8 sm:grid-cols-3 md:col-span-8 lg:col-span-7">
            {navigation.footerGroups.map((group) => (
              <div key={group.title} className="space-y-4">
                <h2 className="miw-eyebrow">{group.title}</h2>
                <ul className="space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[44px] items-center text-sm text-[var(--miw-mineral)] transition-colors hover:text-[var(--miw-ivory)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--surface-border)] pt-6 text-xs text-[var(--miw-taupe)] sm:flex-row sm:items-center sm:justify-between">
          <p>{business.brandName} — Phase 1 Foundation Shell</p>
          <p>No fabricated projects, testimonials, or contact details are published.</p>
        </div>
      </div>
    </footer>
  );
}
