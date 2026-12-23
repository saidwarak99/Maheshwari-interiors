import Link from "next/link";
import { getVisibleContacts } from "@content/data/business";
import type { BusinessInfo, NavigationConfig } from "@content/types";
import { BrandMark } from "@components/brand/BrandMark";

export interface SiteFooterProps {
  business: BusinessInfo;
  navigation: NavigationConfig;
}

export function SiteFooter({ business, navigation }: SiteFooterProps) {
  const visibleContacts = getVisibleContacts(business);

  return (
    <footer
      id="site-footer"
      data-surface="ink"
      className="border-t border-[#F5F3EE]/12 bg-[var(--surface-bg)] text-[var(--surface-fg)]"
    >
      <div className="miw-container py-12 md:py-16 lg:py-20">
        <div className="miw-grid items-start gap-y-8 md:gap-y-10">
          <div className="col-span-4 space-y-4 md:col-span-8 md:space-y-6 lg:col-span-5">
            <BrandMark variant="stacked" tone="light" className="max-w-[168px] md:max-w-[200px]" />
            <p className="miw-measure text-sm leading-relaxed text-[var(--miw-mineral)]">
              {business.primaryTagline} {business.supportingHeadline}
            </p>
            <div className="border-l border-[var(--miw-border-dark)] pl-4 text-xs leading-relaxed text-[var(--miw-taupe)]">
              <p className="font-medium uppercase tracking-[0.12em] text-[var(--miw-ivory)]">
                {business.industry} · {business.serviceRegion}
              </p>
              {visibleContacts.length > 0 ? (
                <ul className="mt-2 space-y-1">
                  {visibleContacts.map((item) => (
                    <li key={item.key}>
                      <span className="text-[var(--miw-mineral)]">{item.label}: </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="inline-flex min-h-[44px] items-center text-[var(--miw-ivory)] underline underline-offset-4"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-[var(--miw-ivory)]">{item.value}</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1">Direct contact endpoints pending client verification.</p>
              )}
            </div>
          </div>

          <div className="col-span-4 grid gap-x-6 gap-y-5 min-[350px]:grid-cols-2 sm:grid-cols-3 md:col-span-8 md:gap-8 lg:col-span-7">
            {navigation.footerGroups.map((group) => (
              <div key={group.title} className="space-y-2 md:space-y-4">
                <h2 className="miw-eyebrow">{group.title}</h2>
                <ul className="space-y-0 md:space-y-1">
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

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--surface-border)] pt-5 text-xs text-[var(--miw-taupe)] sm:flex-row sm:items-center sm:justify-between md:mt-14 md:pt-6">
          <p>
            {business.brandName} · {business.serviceRegion}
          </p>
          <p>
            {business.industry} across {business.serviceRegion}.
          </p>
        </div>
      </div>
    </footer>
  );
}
