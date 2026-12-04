import { Breadcrumb, BreadcrumbItem, Column, Grid, Link } from "@carbon/react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import { productBreadcrumbJsonLd } from "@/lib/seo";
import { YSS, YSS_NAV, YSS_PATHS } from "@/lib/youth-sports-site";

type Props = {
  /** Route path of the page being rendered; marks the current product navigation item. */
  current: string;
  title: string;
  /** Optional lead paragraph shown under the title. */
  lead?: string;
  /** Show the "Last updated" line (policy and terms pages). */
  showUpdated?: boolean;
  children: React.ReactNode;
};

/** Shared layout for all Youth Sports Site pages. */
export function ProductPage({
  current,
  title,
  lead,
  showUpdated = false,
  children,
}: Readonly<Props>) {
  const isOverview = current === YSS_PATHS.overview;

  return (
    <SiteShell>
      <JsonLd data={productBreadcrumbJsonLd(current, title)} />
      <div className="product-page cds--padding-top-07 cds--padding-bottom-09">
        <Grid narrow>
          <Column lg={12} md={8} sm={4}>
            <Breadcrumb noTrailingSlash className="cds--margin-bottom-05">
              <BreadcrumbItem href="/">JASADA, LLC</BreadcrumbItem>
              {isOverview ? (
                <BreadcrumbItem href={current} isCurrentPage>
                  {YSS.name}
                </BreadcrumbItem>
              ) : (
                <>
                  <BreadcrumbItem href={YSS_PATHS.overview}>
                    {YSS.name}
                  </BreadcrumbItem>
                  <BreadcrumbItem href={current} isCurrentPage>
                    {title}
                  </BreadcrumbItem>
                </>
              )}
            </Breadcrumb>

            <nav
              aria-label={`${YSS.name} pages`}
              className="product-subnav cds--margin-bottom-06"
            >
              <ul className="product-subnav__list">
                {YSS_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      size="sm"
                      aria-current={item.href === current ? "page" : undefined}
                      className={
                        item.href === current
                          ? "product-subnav__link product-subnav__link--current"
                          : "product-subnav__link"
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <h1 className="product-page__title page-section-title">{title}</h1>
            {lead ? <p className="product-page__lead">{lead}</p> : null}
            {showUpdated ? (
              <p className="cds--helper-text-01 product-page__updated">
                Last updated: {YSS.lastUpdated}
              </p>
            ) : null}
          </Column>
        </Grid>

        <Grid narrow className="cds--margin-top-06">
          <Column lg={10} md={8} sm={4}>
            <div className="legal-prose">{children}</div>
          </Column>
        </Grid>
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
