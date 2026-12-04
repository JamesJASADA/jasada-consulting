import { Column, Grid, Link } from "@carbon/react";
import { BrandLogo } from "@/components/BrandLogo";
import { EMBLEM_TRADEMARK_NOTICE } from "@/lib/site";
import { YSS, YSS_NAV } from "@/lib/youth-sports-site";

/** Shared corporate footer, with Youth Sports Site policy and support links. */
export function SiteFooter() {
  return (
    <footer className="site-footer cds--padding-top-07 cds--padding-bottom-07">
      <Grid narrow>
        <Column lg={16} md={8} sm={4}>
          <div className="site-footer__inner">
            <BrandLogo variant="footer" alt="" />
            <div className="site-footer__text">
              <p className="cds--helper-text-01 site-footer__copy">
                Copyright © 1983, 2026 JASADA, LLC — All rights reserved.
              </p>
              <p className="cds--helper-text-01 site-footer__tm">
                {EMBLEM_TRADEMARK_NOTICE}
              </p>
            </div>
          </div>
          <nav
            aria-label={`${YSS.name} links`}
            className="site-footer__links cds--margin-top-06"
          >
            <p className="cds--label-01 site-footer__links-title">
              {YSS.name}
            </p>
            <ul className="site-footer__links-list">
              {YSS_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} size="sm">
                    {item.label === "Overview" ? YSS.name : item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Column>
      </Grid>
    </footer>
  );
}
