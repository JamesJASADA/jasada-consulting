import {
  Button,
  Column,
  Grid,
  Layer,
  Link,
  Tile,
} from "@carbon/react";
import { HeroBand } from "@/components/HeroBand";
import { BrandLogo } from "@/components/BrandLogo";
import { HistoryExpandable } from "@/components/HistoryExpandable";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteShell } from "@/components/SiteShell";
import {
  EXPERTISE_AREAS,
  EXPERTISE_INTRO,
  HISTORY_INTRO,
  HISTORY_MORE,
  SITE,
} from "@/lib/site";
import { YSS } from "@/lib/youth-sports-site";

export default function Home() {
  return (
    <SiteShell>
      <HeroBand />

      <Layer level={1}>
        <section
          id="welcome"
          aria-labelledby="welcome-heading"
          className="cds--padding-top-09 cds--padding-bottom-09"
        >
          <Grid narrow>
            <Column lg={10} md={8} sm={4}>
              <h2
                id="welcome-heading"
                className="cds--type-productive-heading-04 cds--margin-bottom-05 page-section-title"
              >
                Welcome
              </h2>
              <Tile className="welcome-panel cds--padding-06 cds--margin-bottom-05">
                <p className="cds--type-body-01 page-section-lead">
                  Have a look around and learn all there is to know about JASADA,
                  LLC. Take a moment to drop us a line so we can talk about next
                  steps.
                </p>
                <div className="cds--margin-top-05">
                  <Link href="#services">Find out more</Link>
                </div>
              </Tile>
            </Column>
          </Grid>
        </section>
      </Layer>

      <section
        id="services"
        aria-labelledby="services-heading"
        className="cds--padding-top-09 cds--padding-bottom-09"
      >
        <Grid narrow>
          <Column lg={10} md={8} sm={4}>
            <h2
              id="services-heading"
              className="cds--type-productive-heading-04 cds--margin-bottom-06 page-section-title"
            >
              What we do
            </h2>

            <h3 className="cds--type-productive-heading-03 cds--margin-bottom-03">
              Quick history
            </h3>
            <HistoryExpandable
              intro={HISTORY_INTRO}
              moreParagraphs={HISTORY_MORE}
            />

            <h3 className="cds--type-productive-heading-03 cds--margin-top-07 cds--margin-bottom-03">
              Our expertise
            </h3>
            <Tile className="cds--margin-bottom-05 expertise-panel">
              <p className="cds--type-body-01 cds--margin-bottom-04">
                {EXPERTISE_INTRO}
              </p>
              <ul className="expertise-list">
                {EXPERTISE_AREAS.map((area) => (
                  <li key={area} className="cds--type-body-01">
                    {area}
                  </li>
                ))}
              </ul>
            </Tile>
          </Column>
        </Grid>
      </section>

      <section
        id="products"
        aria-labelledby="products-heading"
        className="cds--padding-top-09 cds--padding-bottom-09"
      >
        <Grid narrow>
          <Column lg={10} md={8} sm={4}>
            <h2
              id="products-heading"
              className="cds--type-productive-heading-04 cds--margin-bottom-05 page-section-title"
            >
              Products
            </h2>
            <Tile className="welcome-panel cds--padding-06">
              <h3 className="cds--type-productive-heading-03 cds--margin-bottom-03">
                {YSS.name}
              </h3>
              <p className="cds--type-body-01 cds--margin-bottom-05">
                {YSS.name} is a JASADA platform designed to help independent
                youth sports organizations manage their websites, teams,
                rosters, schedules, documents and member communications.
              </p>
              <Button kind="primary" href={YSS.basePath}>
                Learn about {YSS.name}
              </Button>
            </Tile>
          </Column>
        </Grid>
      </section>

      <Layer level={1}>
        <section
          id="about"
          aria-labelledby="about-heading"
          className="cds--padding-top-09 cds--padding-bottom-09"
        >
          <Grid narrow>
            <Column lg={10} md={8} sm={4}>
              <h2
                id="about-heading"
                className="cds--type-productive-heading-04 cds--margin-bottom-05 page-section-title"
              >
                About JASADA, LLC
              </h2>
              <h3 className="cds--type-productive-heading-03 cds--margin-bottom-03">
                Why Us?
              </h3>
              <p className="cds--type-body-01 why-us-text">
                Business partners are key—that&apos;s why when it comes to
                partner and client selection, we&apos;re choosy. We want to give
                each of you the time and guidance you deserve. Whether you&apos;re
                seeking a strategic alliance with the right partner or a special
                skillset or tool,{" "}
                <Link href="#contact">contact us today</Link>. Together we&apos;ll create and
                refine your plan for success. We didn&apos;t get there alone. And
                neither will you.
              </p>
            </Column>
          </Grid>
        </section>
      </Layer>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="contact-section cds--padding-top-09 cds--padding-bottom-10"
      >
        <Grid narrow>
          <Column lg={8} md={6} sm={4}>
            <div className="contact-panel">
              <div className="contact-panel__watermark" aria-hidden>
                <BrandLogo variant="watermark" alt="" />
              </div>
              <Tile className="contact-panel__tile cds--padding-06">
                <h2
                  id="contact-heading"
                  className="cds--type-productive-heading-04 cds--margin-bottom-05 page-section-title"
                >
                  Email us
                </h2>
                <p className="cds--type-body-01 cds--margin-bottom-05">
                  Ready to talk? Send us a message and we&apos;ll follow up on next
                  steps.
                </p>
                <Button kind="primary" href={`mailto:${SITE.contactEmail}`}>
                  Email us
                </Button>
              </Tile>
            </div>
          </Column>
        </Grid>
      </section>

      <SiteFooter />
    </SiteShell>
  );
}
