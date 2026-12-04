import type { Metadata } from "next";
import { Link } from "@carbon/react";
import { Callout, ContactEmailLink } from "@/components/ProductBits";
import { ProductPage } from "@/components/ProductPage";
import { pageMetadata } from "@/lib/seo";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

export const metadata: Metadata = pageMetadata({
  title: "Youth Sports Site SMS Terms",
  description:
    "Terms for the Youth Sports Site text messaging program: informational and operational messages, voluntary consent, message frequency and rates, STOP and HELP.",
  path: YSS_PATHS.smsTerms,
});

export default function SmsTermsPage() {
  return (
    <ProductPage
      current={YSS_PATHS.smsTerms}
      title="Youth Sports Site SMS Terms"
      lead="Terms for the Youth Sports Site text messaging program, operated by JASADA, LLC for participating youth sports organizations."
      showUpdated
    >
      <Callout title="Summary">
        <p>
          By enrolling in {YSS.smsProgramName}, you agree to receive recurring
          automated informational text messages from the participating youth
          sports organization you enroll with, sent through the {YSS.name}{" "}
          platform operated by {YSS.operator}, at the mobile number you verify.
          Message frequency varies. Message and data rates may apply. Reply STOP
          to opt out or HELP for help. Consent is voluntary and is not a
          condition of participation or purchase.
        </p>
      </Callout>

      <h2>1. Program description</h2>
      <p>
        The program is named {YSS.smsProgramName}. It is intended for{" "}
        <strong>informational and operational</strong> messages, not advertising
        or promotional messages. Messages are sent through the platform on behalf
        of the participating organization you enroll with, and are intended to
        identify that organization. Message types include:
      </p>
      <ul>
        <li>practice and game reminders;</li>
        <li>tournament information;</li>
        <li>schedule and location changes;</li>
        <li>weather delays and cancellations;</li>
        <li>administrative announcements;</li>
        <li>mobile number verification codes; and</li>
        <li>other authorized operational communications.</li>
      </ul>

      <h2>2. Who can enroll and how</h2>
      <p>
        Enrollment is voluntary and is intended for authorized adults, including
        parents, legal guardians, coaches and authorized staff. Minors are not
        intended to enroll on their own.
      </p>
      <p>
        <strong>Initial enrollment is intended to be completed only on the web,</strong>{" "}
        after signing in to your {YSS.name} account. You go to your communication
        preferences, review the SMS disclosures, select the consent checkbox
        (which is not selected by default), request a verification code for your
        mobile number, and enter the code you receive. Enrollment is confirmed
        after the code is entered. See the{" "}
        <Link href={YSS_PATHS.smsOptIn}>SMS Opt-In Demonstration</Link> for a
        walkthrough using fictional information.
      </p>
      <p>
        You cannot enroll for the first time by sending a text message.
      </p>

      <h2>3. Voluntary participation</h2>
      <p>
        Participation is voluntary. Consent to receive text messages is{" "}
        <strong>not a condition of participation in any organization or of any
        purchase</strong>. You can use {YSS.name} without enrolling in text
        messages, and your email preferences are separate from your text message
        consent.
      </p>

      <h2>4. Message frequency and rates</h2>
      <p>
        <strong>Message frequency varies</strong>{" "}
        depending on your organization&apos;s schedule and activity.{" "}
        <strong>Message and data rates may apply</strong> according to your
        mobile plan.
      </p>

      <h2>5. Opting out: STOP</h2>
      <p>
        You can opt out at any time by replying <strong>STOP</strong> to any text
        message from the program. You can also ask us to help at{" "}
        <ContactEmailLink />. After you opt out, the program is intended to
        send no further informational messages to that number, other than a
        confirmation of your request.
      </p>

      <h2>6. Help: HELP</h2>
      <p>
        Reply <strong>HELP</strong> to any text message from the program for
        assistance, or contact us at <ContactEmailLink />.
      </p>

      <h2>7. Reactivation after opting out: START or UNSTOP</h2>
      <p>
        If you previously enrolled through the web workflow and later opted out
        by replying STOP, you can resume messages from that same number by
        replying <strong>START</strong> or <strong>UNSTOP</strong>. Reactivation
        by text is different from initial enrollment. It only applies to a number
        that previously completed web enrollment and later opted out, and it is
        not a way to enroll a number for the first time.
      </p>

      <h2>8. Carrier liability</h2>
      <p>
        Wireless carriers are not liable for delayed or undelivered messages.
      </p>

      <h2>9. Privacy and other terms</h2>
      <p>
        Participation in the program is subject to the{" "}
        <Link href={YSS_PATHS.privacy}>Privacy Policy</Link> and the{" "}
        <Link href={YSS_PATHS.terms}>Terms of Service</Link>. Text messaging
        opt-in data and consent are handled as described in the Privacy Policy.
      </p>

      <h2>10. Support</h2>
      <p>
        For help with the text messaging program, email <ContactEmailLink />.
        See also the <Link href={YSS_PATHS.support}>Support</Link> page.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>
        We may update these SMS terms. The &ldquo;Last updated&rdquo; date at the
        top shows when they last changed.
      </p>
    </ProductPage>
  );
}
