import type { Metadata } from "next";
import { Button, Link, Tile } from "@carbon/react";
import { ContactEmailLink } from "@/components/ProductBits";
import { ProductPage } from "@/components/ProductPage";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

export const metadata: Metadata = {
  title: "Youth Sports Site",
  description:
    "Youth Sports Site is a JASADA platform designed to help independent youth sports organizations manage their websites, teams, rosters, schedules, documents and member communications.",
  alternates: { canonical: YSS_PATHS.overview },
};

const capabilities = [
  {
    title: "Websites",
    text: "Designed to give each organization its own public website and identity.",
  },
  {
    title: "Teams and rosters",
    text: "Designed to help organizations organize teams, rosters and the adults associated with them.",
  },
  {
    title: "Schedules",
    text: "Designed to help organizations publish practices, games, tournaments and changes.",
  },
  {
    title: "Documents",
    text: "Designed to help organizations share forms and other documents with their members.",
  },
  {
    title: "Member communications",
    text: "Designed to support email and, for adults who choose it, informational text messages from their organization.",
  },
] as const;

export default function YouthSportsSitePage() {
  return (
    <ProductPage
      current={YSS_PATHS.overview}
      title={YSS.name}
      lead="Youth Sports Site is a JASADA platform designed to help independent youth sports organizations manage their websites, teams, rosters, schedules, documents and member communications."
    >
      <p>
        The platform enables organizations to maintain their own identity and
        independently manage their operations while benefiting from shared
        technology, secure infrastructure and integrated communications
        services.
      </p>
      <p>
        Each organization maintains its own member information, administrative
        controls and communication preferences.
      </p>

      <h2>What the platform is designed to support</h2>
      <div className="product-cards">
        {capabilities.map((c) => (
          <Tile key={c.title} className="product-card">
            <h3 className="product-card__title">{c.title}</h3>
            <p className="product-card__text">{c.text}</p>
          </Tile>
        ))}
      </div>
      <p className="cds--helper-text-01">
        This page describes the platform&apos;s design and intended use. The
        capabilities available to a particular organization may vary.
      </p>

      <h2>Independent by design</h2>
      <p>
        Youth Sports Site is built for many independent organizations, not a
        single club or league. JASADA operates the technology platform.
        Participating organizations run their own programs, decide who is
        authorized to administer their accounts, and manage their own
        relationships with their members. The platform is designed to keep each
        organization&apos;s information separate from that of other
        organizations.
      </p>

      <h2>Member communications</h2>
      <p>
        Organizations use the platform to send operational information such as
        schedule changes, location updates and administrative announcements. Text
        messaging is optional and is intended for authorized adults, including
        parents, legal guardians, coaches and authorized staff. Enrollment is
        voluntary and requires an explicit opt-in. The messaging program is
        informational and operational, not promotional.
      </p>
      <ul>
        <li>
          <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link>: the terms of the
          text messaging program.
        </li>
        <li>
          <Link href={YSS_PATHS.smsOptIn}>SMS Opt-In Demonstration</Link>: a
          walkthrough of the intended consent workflow, using fictional
          information.
        </li>
      </ul>

      <h2>Policies and support</h2>
      <ul>
        <li>
          <Link href={YSS_PATHS.privacy}>Privacy Policy</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.terms}>Terms of Service</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.support}>Support</Link>
        </li>
      </ul>

      <h2>Contact JASADA</h2>
      <p>
        Questions about Youth Sports Site? Email <ContactEmailLink />.
      </p>
      <Button kind="primary" href={`mailto:${YSS.contactEmail}`}>
        Email us
      </Button>
    </ProductPage>
  );
}
