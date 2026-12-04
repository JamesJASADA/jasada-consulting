import { ArrowRight, Code, Partnership, Roadmap } from "@carbon/icons-react";
import type { Metadata } from "next";
import { BrandLogo } from "@/components/BrandLogo";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import {
  CAPABILITIES,
  CAPABILITIES_INTRO,
  CONTACT,
  HERO,
  HISTORY_CONTINUED,
  HISTORY_LEAD,
  PRODUCTS,
  TIMELINE,
  TIMELINE_NOTE,
  WHY_CLOSING,
  WHY_POINTS,
} from "@/lib/home-content";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  ORGANIZATION_JSON_LD,
  pageMetadata,
} from "@/lib/seo";
import { EMBLEM_IMAGE_ALT, EMBLEM_TRADEMARK_NOTICE, SITE } from "@/lib/site";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  absoluteTitle: true,
  description: HOME_DESCRIPTION,
  path: "/",
});

const CAPABILITY_ICONS = {
  consulting: Roadmap,
  technology: Code,
  alliances: Partnership,
} as const;

export default function Home() {
  return (
    <SiteShell flush>
      <JsonLd data={ORGANIZATION_JSON_LD} />
      <Hero />
      <Capabilities />
      <Products />
      <History />
      <WhyJasada />
      <Contact />
      <SiteFooter />
    </SiteShell>
  );
}

function Hero() {
  return (
    <section className="jh-hero" aria-labelledby="hero-heading">
      <div className="jh-container">
        <div className="jh-hero__grid">
          <div className="jh-hero__copy">
            <p className="jh-eyebrow jh-eyebrow--gold">
              {HERO.eyebrow}
            </p>
            <h1 id="hero-heading" className="jh-hero__title">
              {HERO.heading}
            </h1>
            <p className="jh-hero__lead">{HERO.lead}</p>
            <div className="jh-actions">
              <a className="jh-btn jh-btn--primary" href="#contact">
                Contact us
                <ArrowRight size={20} aria-hidden="true" />
              </a>
              <a className="jh-btn jh-btn--ghost" href="#capabilities">
                What we do
              </a>
            </div>
          </div>
          <figure className="jh-hero__figure">
            <BrandLogo variant="hero" alt={EMBLEM_IMAGE_ALT} priority />
            <figcaption className="jh-hero__caption">
              {EMBLEM_TRADEMARK_NOTICE}
            </figcaption>
          </figure>
        </div>

        <dl className="jh-facts">
          {HERO.facts.map((fact) => (
            <div key={fact.label} className="jh-facts__item">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
}: Readonly<{ id: string; eyebrow: string; title: string; lead?: string }>) {
  return (
    <div className="jh-section__head">
      <p className="jh-eyebrow">{eyebrow}</p>
      <h2 id={id} className="jh-h2">
        {title}
      </h2>
      {lead ? <p className="jh-lead">{lead}</p> : null}
    </div>
  );
}

function Capabilities() {
  return (
    <section
      id="capabilities"
      className="jh-section jh-section--paper"
      aria-labelledby="capabilities-heading"
    >
      <div className="jh-container">
        <SectionHeading
          id="capabilities-heading"
          eyebrow="What we do"
          title="Consulting and technology, built on experience"
          lead={CAPABILITIES_INTRO}
        />
        <ul className="jh-cards">
          {CAPABILITIES.map((item) => {
            const Icon = CAPABILITY_ICONS[item.id];
            return (
              <li key={item.id} className="jh-card">
                <span className="jh-card__icon" aria-hidden="true">
                  <Icon size={28} />
                </span>
                <h3 className="jh-card__title">{item.title}</h3>
                <p className="jh-card__text">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section
      id="products"
      className="jh-section"
      aria-labelledby="products-heading"
    >
      <div className="jh-container">
        <SectionHeading
          id="products-heading"
          eyebrow="Products"
          title="Platforms from JASADA"
        />
        <ul className="jh-products">
          {PRODUCTS.map((product) => (
            <li key={product.id} className="jh-product">
              <div className="jh-product__main">
                <p className="jh-product__label">{product.label}</p>
                <h3 className="jh-product__name">{product.name}</h3>
                <p className="jh-product__text">{product.description}</p>
                <div className="jh-actions">
                  <a className="jh-btn jh-btn--primary" href={product.href}>
                    {product.cta}
                    <ArrowRight size={20} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <ul
                className="jh-product__links"
                aria-label={`${product.name} information`}
              >
                <li>
                  <a href={YSS_PATHS.privacy}>Privacy Policy</a>
                </li>
                <li>
                  <a href={YSS_PATHS.terms}>Terms of Service</a>
                </li>
                <li>
                  <a href={YSS_PATHS.smsTerms}>SMS Terms</a>
                </li>
                <li>
                  <a href={YSS_PATHS.support}>Support</a>
                </li>
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function History() {
  return (
    <section
      id="history"
      className="jh-section jh-section--paper"
      aria-labelledby="history-heading"
    >
      <div className="jh-container jh-history">
        <div className="jh-history__intro">
          <SectionHeading
            id="history-heading"
            eyebrow="Since 1983"
            title="Our history"
            lead={HISTORY_LEAD}
          />
        </div>

        <div className="jh-history__timeline">
          <ol className="jh-timeline">
            {TIMELINE.map((entry) => (
              <li key={entry.when} className="jh-timeline__item">
                <p className="jh-timeline__when">
                  <span>{entry.when}</span>
                </p>
                <h3 className="jh-timeline__title">{entry.title}</h3>
                <p className="jh-timeline__text">{entry.text}</p>
              </li>
            ))}
          </ol>
          <p className="jh-note">{TIMELINE_NOTE}</p>
        </div>

        <details className="jh-history__more">
          <summary>
            <span className="jh-more__closed">Read the complete history</span>
            <span className="jh-more__open">Hide the complete history</span>
          </summary>
          <div className="jh-history__narrative">
            {HISTORY_CONTINUED.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}

function WhyJasada() {
  return (
    <section
      id="why-jasada"
      className="jh-section jh-section--ink"
      aria-labelledby="why-heading"
    >
      <div className="jh-container">
        <SectionHeading id="why-heading" eyebrow="Why us" title="Why JASADA?" />
        <ul className="jh-why">
          {WHY_POINTS.map((point) => (
            <li key={point.id} className="jh-why__item">
              <h3 className="jh-why__title">{point.title}</h3>
              <p className="jh-why__text">
                {point.text}
                {"linkText" in point ? (
                  <>
                    {" "}
                    <a href="#contact">{point.linkText}</a>
                    {point.textAfter}
                  </>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
        <p className="jh-why__closing">{WHY_CLOSING}</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      id="contact"
      className="jh-section jh-section--contact"
      aria-labelledby="contact-heading"
    >
      <div className="jh-container">
        <div className="jh-contact">
          <div className="jh-contact__copy">
            <p className="jh-eyebrow">Contact</p>
            <h2 id="contact-heading" className="jh-h2">
              {CONTACT.heading}
            </h2>
            <p className="jh-lead">{CONTACT.text}</p>
            <div className="jh-actions">
              <a
                className="jh-btn jh-btn--primary"
                href={`mailto:${SITE.contactEmail}`}
              >
                Email {SITE.contactEmail}
                <ArrowRight size={20} aria-hidden="true" />
              </a>
            </div>
            <p className="jh-contact__support">
              Looking for help with {YSS.name}?{" "}
              <a href={YSS_PATHS.support}>Visit the support page</a>.
            </p>
          </div>
          <div className="jh-contact__mark">
            <BrandLogo variant="gold" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
