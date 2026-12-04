import type { Metadata } from "next";
import { Link } from "@carbon/react";
import { Callout, ContactEmailLink } from "@/components/ProductBits";
import { ProductPage } from "@/components/ProductPage";
import {
  SMS_NON_SHARING_CLAUSE,
  YSS,
  YSS_PATHS,
} from "@/lib/youth-sports-site";

export const metadata: Metadata = {
  title: "Youth Sports Site Privacy Policy",
  description:
    "How JASADA, LLC handles information as the operator of the Youth Sports Site platform, including account, member, email and SMS information.",
  alternates: { canonical: YSS_PATHS.privacy },
};

export default function PrivacyPage() {
  return (
    <ProductPage
      current={YSS_PATHS.privacy}
      title="Youth Sports Site Privacy Policy"
      lead="This policy explains how JASADA, LLC handles information as the operator of the Youth Sports Site platform."
      showUpdated
    >
      <h2>1. Who this policy covers</h2>
      <p>
        Youth Sports Site is a technology platform operated by JASADA, LLC
        (&ldquo;JASADA,&rdquo; &ldquo;we&rdquo; or &ldquo;us&rdquo;). It is used
        by independent youth sports organizations (&ldquo;participating
        organizations&rdquo;) and by the adults connected to them. This policy
        describes JASADA&apos;s responsibilities as the platform operator.
      </p>
      <p>
        It does not describe the corporate website at jasada.com generally, and
        it does not replace any privacy practices or notices that a
        participating organization provides to its own members.
      </p>

      <h2>2. How responsibilities are divided</h2>
      <p>In plain terms:</p>
      <ul>
        <li>
          JASADA operates the platform and the infrastructure it runs on, and
          handles the information needed to run it.
        </li>
        <li>
          Each participating organization decides which members and participants
          to add, what information to record, who may administer its account,
          and what it communicates to its members.
        </li>
        <li>
          Each organization&apos;s information is intended to be kept separate
          from other organizations&apos; information, and administrators are
          intended to see only the information for their own organization.
        </li>
      </ul>
      <p>
        These roles are described in plain language and are not a formal legal
        classification of JASADA&apos;s role under any particular privacy law.
      </p>

      <h2>3. Information we collect and why</h2>
      <h3>Account information</h3>
      <p>
        To create and secure accounts, we handle information such as your name,
        your email address and information related to how you sign in. Accounts
        are intended for authorized adults.
      </p>
      <h3>Organization and member information</h3>
      <p>
        Participating organizations and their authorized administrators enter
        information about their organization and members, such as names,
        contact details, team assignments, rosters, schedules and documents. We
        handle this information so the platform can provide these features to
        the organization.
      </p>
      <h3>Communication preferences</h3>
      <p>
        We store communication preferences, such as whether an adult has chosen
        to receive email or text messages from an organization, so that the
        platform can follow those choices.
      </p>
      <h3>Technical information</h3>
      <p>
        Like most online services, our servers and hosting providers may
        automatically record technical information such as IP address, browser
        type, device type and request logs when you use the platform.
      </p>

      <h2>4. Youth participant information</h2>
      <p>
        Roster and team management involves information about youth
        participants, such as a participant&apos;s name and team. That
        information is entered by participating organizations and their
        authorized adults, not by the participants themselves. Youth Sports Site
        accounts and text message enrollment are intended for authorized adults,
        including parents, legal guardians, coaches and authorized staff. Minors
        are not intended to create accounts or to enroll in text messages on
        their own.
      </p>
      <p>
        Participating organizations are responsible for having appropriate
        authority to provide youth participant information to the platform. If
        you believe a minor has enrolled in text messages or that information
        about a youth participant should be reviewed or removed, contact{" "}
        <ContactEmailLink />.
      </p>

      <h2>5. Account sign-in and Google</h2>
      <p>
        Where sign-in with Google is offered, Google tells us that you have
        authenticated and shares basic profile information, such as your name
        and email address. We do not receive your Google password.
      </p>
      <p>
        Where an authorized administrator chooses to connect an optional Google
        service to their organization&apos;s account, the platform accesses only
        the Google data that the administrator authorizes, and uses it only to
        provide the feature that was connected. The administrator can revoke
        that access from their Google Account settings. JASADA&apos;s use of
        information received from Google APIs adheres to the{" "}
        <Link
          href="https://developers.google.com/terms/api-services-user-data-policy"
          target="_blank"
          rel="noopener noreferrer"
        >
          Google API Services User Data Policy
        </Link>
        , including the Limited Use requirements.
      </p>

      <h2>6. Email communications</h2>
      <p>
        Organizations use the platform to send email to their members. We may
        send account and service emails, such as sign-in and account notices, as
        needed to operate the platform. Email preferences are separate from text
        message consent.
      </p>

      <h2>7. Text messages, mobile number verification and consent</h2>
      <p>
        Text messaging is optional and is intended for informational and
        operational messages, not promotional messages. Text messages are sent
        through the platform on behalf of the participating organization the
        adult has enrolled with. See the{" "}
        <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link> for message types,
        frequency, rates, and how to opt out or get help.
      </p>
      <ul>
        <li>
          <strong>Mobile number verification.</strong> Before text messages
          begin, the platform is designed to verify the mobile number by sending
          a one-time verification code, which the adult enters to confirm.
        </li>
        <li>
          <strong>Consent and consent history.</strong> Enrollment is voluntary
          and is designed to require the adult to select an unchecked consent
          checkbox. The platform is designed to keep a record of consent and
          related events, such as when a number was verified, when consent was
          given and when a number opted out, so that those choices can be
          honored.
        </li>
        <li>
          <strong>Opt-out.</strong> Adults can reply STOP to any text message to
          opt out.
        </li>
      </ul>

      <h2>8. Service providers and infrastructure</h2>
      <p>
        We use service providers to operate the platform. These include hosting
        and infrastructure providers, providers that deliver email and text
        messages (including mobile number verification codes), and Google where
        you use Google sign-in or an authorized Google integration. These
        providers handle information as needed to provide their services to the
        platform.
      </p>

      <h2>9. How information is shared</h2>
      <p>We do not sell personal information. We share information only:</p>
      <ul>
        <li>
          <strong>With participating organizations.</strong>{" "}
          An organization&apos;s authorized administrators can see the information associated with
          their own organization.
        </li>
        <li>
          <strong>With service providers</strong> that handle information as
          described in section 8, as needed to operate the platform.
        </li>
        <li>
          <strong>When required or permitted by law,</strong> or to protect the
          rights, safety or security of people or the platform.
        </li>
        <li>
          <strong>In a business transfer,</strong> such as a merger or sale of
          the platform.
        </li>
      </ul>
      <Callout title="Mobile numbers and text message consent">
        <p>
          We do not sell mobile numbers or text message consent information, and
          we do not share them with third parties or affiliates for marketing or
          promotional purposes. Service providers that transmit text messages
          handle mobile numbers only as needed to deliver messages and
          verification codes.
        </p>
        <p>
          <strong>{SMS_NON_SHARING_CLAUSE}</strong>
        </p>
      </Callout>

      <h2>10. Retention and deletion requests</h2>
      <p>
        How long information is kept depends on the type of information and on
        the needs of the participating organization that entered it. To request
        deletion of information associated with you or a youth participant,
        email <ContactEmailLink />. Where appropriate we may work with the
        participating organization to review your request.
      </p>
      <p>
        We cannot promise that every request will result in deletion. Some
        information may need to be kept where required or permitted by law, or
        to honor your choices, for example to keep a record that a mobile number
        has opted out of text messages.
      </p>

      <h2>11. Security</h2>
      <p>
        No method of transmission or storage is completely secure, and we cannot
        guarantee the security of information.
      </p>

      <h2>12. Changes to this policy</h2>
      <p>
        We may update this policy. The &ldquo;Last updated&rdquo; date at the top
        shows when it last changed.
      </p>

      <h2>13. Privacy questions and support</h2>
      <p>
        For privacy questions, data deletion requests, or help with{" "}
        {YSS.name}, email <ContactEmailLink />. You can also see our{" "}
        <Link href={YSS_PATHS.terms}>Terms of Service</Link> and the{" "}
        <Link href={YSS_PATHS.support}>Support</Link> page.
      </p>
    </ProductPage>
  );
}
