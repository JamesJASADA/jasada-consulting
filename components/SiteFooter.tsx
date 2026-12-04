import { BrandLogo } from "@/components/BrandLogo";
import { HOME_NAV } from "@/lib/home-content";
import { EMBLEM_TRADEMARK_NOTICE, SITE } from "@/lib/site";
import { YSS, YSS_NAV } from "@/lib/youth-sports-site";

/** Shared corporate footer for the homepage and the Youth Sports Site pages. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="jh-container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <div className="site-footer__lockup">
              <BrandLogo variant="footer" alt="" />
              <span className="site-footer__name">JASADA, LLC</span>
            </div>
            <p className="site-footer__tagline">
              Business consulting and practical technology since 1983.
            </p>
          </div>

          <nav aria-label="Company" className="site-footer__col">
            <p className="site-footer__title">Company</p>
            <ul className="site-footer__list">
              {HOME_NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={`${YSS.name} links`} className="site-footer__col">
            <p className="site-footer__title">{YSS.name}</p>
            <ul className="site-footer__list">
              {YSS_NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>
                    {item.label === "Overview" ? YSS.name : item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__col">
            <p className="site-footer__title">Contact</p>
            <ul className="site-footer__list">
              <li>
                <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__legal">
          <p className="site-footer__copy">
            Copyright © 1983, 2026 JASADA, LLC — All rights reserved.
          </p>
          <p className="site-footer__tm">{EMBLEM_TRADEMARK_NOTICE}</p>
        </div>
      </div>
    </footer>
  );
}
