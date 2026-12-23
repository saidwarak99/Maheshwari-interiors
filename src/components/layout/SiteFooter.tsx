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
        <div className="miw-grid items-start gap-y-8 md:gap-y-10">
          <div className="col-span-4 space-y-4 md:col-span-8 md:space-y-6 lg:col-span-5">
            <BrandMark variant="stacked" tone="light" className="max-w-[168px] md:max-w-[200px]" />
            <p className="miw-measure text-sm leading-relaxed text-[var(--miw-mineral)]">
              {business.primaryTagline} {business.supportingHeadline}
            </p>
            <div className="border-l border-[var(--miw-border-dark)] pl-4 text-xs leading-relaxed text-[var(--miw-taupe)]">
              <p className="font-medium uppercase tracking-[0.12em] text-[var(--miw-ivory)]">
                {business.brandName} · Formerly known as {business.formerBrandName}
              </p>
              <p className="mt-0.5 text-[var(--miw-mineral)]">
                {business.industry} · {business.serviceRegion}
              </p>

              <ul className="mt-2.5 space-y-0.5">
                {phone.value ? (
                  <li>
                    <span className="text-[var(--miw-mineral)]">Phone: </span>
                    <a
                      href={phone.href ?? `tel:${phone.value.replace(/[^\d+]/g, "")}`}
                      className="inline-flex min-h-[44px] items-center text-[var(--miw-ivory)] underline underline-offset-4"
                    >
                      {phone.value}
                    </a>
                    {secondaryPhone.value ? (
                      <>
                        <span className="mx-2 text-[var(--miw-taupe)]">/</span>
                        <a
                          href={
                            secondaryPhone.href ??
                            `tel:${secondaryPhone.value.replace(/[^\d+]/g, "")}`
                          }
                          className="inline-flex min-h-[44px] items-center text-[var(--miw-ivory)] underline underline-offset-4"
                        >
                          {secondaryPhone.value}
                        </a>
                      </>
                    ) : null}
                  </li>
                ) : null}

                {email.value ? (
                  <li>
                    <span className="text-[var(--miw-mineral)]">Email: </span>
                    <a
                      href={email.href ?? `mailto:${email.value}`}
                      className="inline-flex min-h-[44px] items-center text-[var(--miw-ivory)] underline underline-offset-4"
                    >
                      {email.value}
                    </a>
                  </li>
                ) : null}

                {officeAddress.value ? (
                  <li className="pt-1 leading-relaxed text-[var(--miw-mineral)]">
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
                  </li>
                ) : null}
              </ul>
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
