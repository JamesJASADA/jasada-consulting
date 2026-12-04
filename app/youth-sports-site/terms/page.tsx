import type { Metadata } from "next";
import { Link } from "@carbon/react";
import { ContactEmailLink } from "@/components/ProductBits";
import { ProductPage } from "@/components/ProductPage";
import { pageMetadata } from "@/lib/seo";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

export const metadata: Metadata = pageMetadata({
  title: "Youth Sports Site Terms of Service",
  description:
    "Terms for using the Youth Sports Site platform operated by JASADA, LLC, including the responsibilities of participating organizations and authorized users.",
  path: YSS_PATHS.terms,
});

export default function TermsPage() {
  return (
    <ProductPage
      current={YSS_PATHS.terms}
      title="Youth Sports Site Terms of Service"
      lead="These terms describe how the Youth Sports Site platform operated by JASADA, LLC may be used."
      showUpdated
    >
      <h2>1. About these terms</h2>
      <p>
        These terms apply to the use of the {YSS.name} platform (the
        &ldquo;platform&rdquo;), which is operated by JASADA, LLC
        (&ldquo;JASADA,&rdquo; &ldquo;we&rdquo; or &ldquo;us&rdquo;). They apply
        to participating organizations and to the administrators, coaches,
        parents, guardians and other adults who use the platform. By using the
        platform you agree to these terms. Text messaging is also subject to the{" "}
        <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link>, and our handling of
        information is described in the{" "}
        <Link href={YSS_PATHS.privacy}>Privacy Policy</Link>.
      </p>

      <h2>2. JASADA&apos;s role</h2>
      <p>
        JASADA operates the technology platform and the infrastructure and
        communications services it relies on. JASADA is not a youth sports
        organization. Participating organizations are independent of JASADA and
        of each other, and each is responsible for its own programs, decisions
        and relationships with its members.
      </p>

      <h2>3. Participating organizations</h2>
      <p>Each participating organization is responsible for:</p>
      <ul>
        <li>deciding who is authorized to administer its account;</li>
        <li>
          the accuracy of the organization, member and participant information
          it provides, and for having appropriate authority to provide it,
          including information about youth participants;
        </li>
        <li>
          its own communications to members and for having appropriate
          permission to send them;
        </li>
        <li>
          its own policies, notices and practices toward its members and
          participants; and
        </li>
        <li>
          the conduct of its administrators, coaches and other users on the
          platform.
        </li>
      </ul>

      <h2>4. Administrators, coaches, parents and guardians</h2>
      <p>
        Accounts are intended for authorized adults: organization
        administrators and authorized staff, coaches, and parents or legal
        guardians. What each user can see and do depends on the role the
        participating organization assigns. Minors are not intended to create
        accounts or to enroll in text messages on their own.
      </p>

      <h2>5. Account responsibilities</h2>
      <ul>
        <li>Provide accurate information when you create or use an account.</li>
        <li>
          Keep your sign-in credentials secure, and do not share your account.
        </li>
        <li>
          You are responsible for activity under your account. Tell us at{" "}
          <ContactEmailLink /> if you believe your account has been used without
          your permission.
        </li>
      </ul>

      <h2>6. Appropriate use</h2>
      <p>You agree not to use the platform to:</p>
      <ul>
        <li>violate any law or the rights of others;</li>
        <li>
          access information or accounts you are not authorized to access,
          including another organization&apos;s information;
        </li>
        <li>
          send unlawful, deceptive, harassing or unauthorized communications, or
          promotional text messages through the text messaging program;
        </li>
        <li>
          interfere with, disrupt or attempt to gain unauthorized access to the
          platform or its infrastructure; or
        </li>
        <li>upload content you do not have the right to share.</li>
      </ul>
      <p>
        JASADA and participating organizations may take appropriate steps to
        address misuse of the platform.
      </p>

      <h2>7. Member information and communication permissions</h2>
      <p>
        Participating organizations and their authorized users may use the
        platform to communicate with members only as the members have permitted
        or as otherwise allowed by law.
      </p>
      <ul>
        <li>
          Text message enrollment is voluntary, is available to authorized
          adults only, and requires explicit consent. Consent is not a condition
          of participation in an organization or of any purchase.
        </li>
        <li>
          Text messaging is for informational and operational messages. It is
          not for advertising or promotional messages.
        </li>
        <li>
          Organizations and users must respect opt-outs and must not send text
          messages to anyone who has not enrolled or who has opted out.
        </li>
      </ul>

      <h2>8. Third-party services</h2>
      <p>
        The platform may work with third-party services, such as Google sign-in
        and authorized Google integrations, and with service providers that
        deliver email and text messages. Your use of those services may also be
        subject to the providers&apos; own terms.
      </p>

      <h2>9. Support and contact</h2>
      <p>
        For questions about these terms, support, privacy requests or text
        message help, email <ContactEmailLink />. See also the{" "}
        <Link href={YSS_PATHS.support}>Support</Link> page.
      </p>

      <h2>10. Changes to these terms</h2>
      <p>
        We may update these terms. The &ldquo;Last updated&rdquo; date at the top
        shows when they last changed.
      </p>
    </ProductPage>
  );
}
