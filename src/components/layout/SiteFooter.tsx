import Link from "next/link";
import type { BusinessInfo, NavigationConfig } from "@content/types";
import { BrandMark } from "@components/brand/BrandMark";

export interface SiteFooterProps {
  business: BusinessInfo;
  navigation: NavigationConfig;
}

export function SiteFooter({ business, navigation }: SiteFooterProps) {
  const { phone, secondaryPhone, email, officeAddress, googleMapsUrl } = business.verifiedContacts;

  return (
    <footer
      id="site-footer"
      data-surface="ink"
      className="border-t border-[#F5F3EE]/12 bg-[var(--surface-bg)] text-[var(--surface-fg)]"
    >
      <div className="miw-container py-12 md:py-16 lg:py-20">
        <div className="miw-grid items-start gap-y-10">
          <div className="col-span-4 space-y-5 md:col-span-8 md:space-y-6 lg:col-span-5">
            <BrandMark variant="stacked" tone="light" className="max-w-[184px] md:max-w-[216px]" />
            <p className="miw-measure text-sm leading-relaxed text-[var(--miw-mineral)]">
              {business.primaryTagline} {business.supportingHeadline}
            </p>
            <div className="border-l border-[var(--miw-border-dark)] pl-4 text-xs leading-relaxed text-[var(--miw-taupe)]">
              <p className="font-medium uppercase tracking-[0.12em] text-[var(--miw-ivory)]">
                {business.brandName} · Formerly {business.formerBrandName}
              </p>
              <p className="mt-1 text-[var(--miw-mineral)]">
                {business.industry} · {business.serviceRegion}
              </p>

              <dl className="mt-3.5 space-y-2.5">
                {phone.value ? (
                  <div>
                    <dt className="sr-only">Phone</dt>
                    <dd className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--miw-taupe)]">
                        Tel
                      </span>
                      <a
                        href={phone.href ?? `tel:${phone.value.replace(/[^\d+]/g, "")}`}
                        className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-[var(--miw-ivory)] underline underline-offset-4 md:min-h-[32px]"
                      >
                        {phone.value}
                      </a>
                      {secondaryPhone.value ? (
                        <>
                          <span className="text-[var(--miw-taupe)]">/</span>
                          <a
                            href={
                              secondaryPhone.href ??
                              `tel:${secondaryPhone.value.replace(/[^\d+]/g, "")}`
                            }
                            className="inline-flex min-h-[44px] items-center text-[13px] font-medium text-[var(--miw-ivory)] underline underline-offset-4 md:min-h-[32px]"
                          >
                            {secondaryPhone.value}
                          </a>
                        </>
                      ) : null}
                    </dd>
                  </div>
                ) : null}

                {email.value ? (
                  <div>
                    <dt className="sr-only">Email</dt>
                    <dd className="flex flex-wrap items-center gap-x-2">
                      <span className="text-[11px] uppercase tracking-[0.12em] text-[var(--miw-taupe)]">
                        Email
                      </span>
                      <a
                        href={email.href ?? `mailto:${email.value}`}
                        className="inline-flex min-h-[44px] items-center text-[13px] text-[var(--miw-ivory)] underline underline-offset-4 md:min-h-[32px]"
                      >
                        {email.value}
                      </a>
                    </dd>
                  </div>
                ) : null}

                {officeAddress.value ? (
                  <div className="pt-1">
                    <dt className="text-[11px] uppercase tracking-[0.12em] text-[var(--miw-taupe)]">
                      Studio
                    </dt>
                    <dd className="mt-1 leading-relaxed text-[var(--miw-mineral)]">
                      <span>{officeAddress.value}</span>
                      {googleMapsUrl.value ? (
                        <span className="ml-2">
                          <a
                            href={googleMapsUrl.value}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block whitespace-nowrap text-[var(--miw-ivory)] underline underline-offset-4"
                          >
                            Directions &rarr;
                          </a>
                        </span>
                      ) : null}
                    </dd>
                  </div>
                ) : null}
              </dl>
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
            {business.brandName} · Formerly {business.formerBrandName}
          </p>
          <p>
            {business.industry} across {business.locationScope}.
          </p>
        </div>
      </div>
    </footer>
  );
}
