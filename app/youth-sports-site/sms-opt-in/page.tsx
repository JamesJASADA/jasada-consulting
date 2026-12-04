import type { Metadata } from "next";
import { Link } from "@carbon/react";
import {
  Callout,
  ContactEmailLink,
  MockupFrame,
} from "@/components/ProductBits";
import { ProductPage } from "@/components/ProductPage";
import { pageMetadata } from "@/lib/seo";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

export const metadata: Metadata = pageMetadata({
  title: "Youth Sports Site SMS Opt-In Demonstration",
  description:
    "A walkthrough of the intended Youth Sports Site SMS consent workflow, using fictional information. This page does not collect any information.",
  path: YSS_PATHS.smsOptIn,
});

const ORG = "Example Youth Organization";

/** The consent disclosure the workflow is intended to present. Fictional organization. */
function ConsentDisclosure() {
  return (
    <div className="mock-consent">
      <span className="mock-checkbox" aria-hidden="true" />
      <p className="mock-consent__text">
        <span className="mock-sr-note">Unchecked checkbox. </span>
        By checking this box, I agree to receive recurring automated
        informational text messages from <strong>{ORG}</strong>, sent through{" "}
        {YSS.name} (operated by {YSS.operator}), at the mobile number I provide.
        Messages may include practice and game reminders, tournament
        information, schedule and location changes, weather delays and
        cancellations, administrative announcements and mobile number
        verification codes. These messages are informational and operational,
        not promotional. <strong>Message frequency varies.</strong>{" "}
        <strong>Message and data rates may apply.</strong> Reply{" "}
        <strong>STOP</strong> to opt out or <strong>HELP</strong> for help.
        Consent is voluntary and is not a condition of participation or
        purchase. See the <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link> and{" "}
        <Link href={YSS_PATHS.privacy}>Privacy Policy</Link>.
      </p>
    </div>
  );
}

export default function SmsOptInPage() {
  return (
    <ProductPage
      current={YSS_PATHS.smsOptIn}
      title="SMS Opt-In Demonstration"
      lead="How an authorized adult is intended to opt in to text messages from a participating organization, shown with fictional information."
    >
      <Callout title="This is a demonstration">
        <p>
          The illustrations on this page are <strong>mockups</strong> created
          to explain the intended workflow. They are not screenshots of an
          operational {YSS.name} implementation. All organization names, people,
          phone numbers and messages shown are fictional.
        </p>
        <p>
          This page does not contain an enrollment form. jasada.com does not
          collect mobile numbers or send text messages.
        </p>
      </Callout>

      <h2>The intended workflow</h2>
      <p>
        Text message enrollment is voluntary and is intended for authorized
        adults, including parents, legal guardians, coaches and authorized
        staff. It happens inside the signed-in {YSS.name} account, in seven
        steps:
      </p>
      <ol>
        <li>An authorized adult signs in to their account.</li>
        <li>They go to their communication preferences.</li>
        <li>
          They review the SMS disclosures and voluntarily select the consent
          checkbox, which is not selected by default.
        </li>
        <li>They request a verification code for their mobile number.</li>
        <li>They receive a verification code by text message.</li>
        <li>They enter the verification code.</li>
        <li>SMS enrollment is confirmed.</li>
      </ol>

      <h2>Step 1. Sign in</h2>
      <p>The adult signs in to their account.</p>
      <MockupFrame caption="Mockup of a sign-in screen for a fictional organization.">
        <p className="mock-heading">Sign in to {ORG}</p>
        <div className="mock-field">
          <span className="mock-field__label">Email</span>
          <span className="mock-field__box">alex@example.com</span>
        </div>
        <div className="mock-field">
          <span className="mock-field__label">Password</span>
          <span className="mock-field__box">••••••••••</span>
        </div>
        <span className="mock-button">Sign in</span>
      </MockupFrame>

      <h2>Steps 2 and 3. Communication preferences and consent</h2>
      <p>
        In communication preferences, the adult reviews the SMS disclosures. The
        consent checkbox is <strong>not selected by default</strong>. Text
        messaging is optional, and email preferences are separate. The adult
        can use the account without enrolling in text messages.
      </p>
      <MockupFrame caption="Mockup of a communication preferences screen. The checkbox starts unchecked.">
        <p className="mock-heading">Communication preferences</p>
        <p className="mock-subheading">Text messages (optional)</p>
        <div className="mock-field">
          <span className="mock-field__label">Mobile number</span>
          <span className="mock-field__box">(555) 555-0100</span>
        </div>
        <ConsentDisclosure />
        <span className="mock-button mock-button--secondary">
          Send verification code
        </span>
      </MockupFrame>

      <h2>Steps 4 and 5. Request and receive a verification code</h2>
      <p>
        After selecting the consent checkbox, the adult requests a verification
        code for their mobile number. The code is sent by text message.
      </p>
      <MockupFrame caption="Mockup of a text message containing a verification code. The wording is illustrative.">
        <div className="mock-sms">
          <p className="mock-sms__from">Text message</p>
          <p className="mock-sms__bubble">
            {ORG}: Your verification code is 123456.
          </p>
        </div>
      </MockupFrame>

      <h2>Step 6. Enter the verification code</h2>
      <p>The adult enters the code to confirm that the number is theirs.</p>
      <MockupFrame caption="Mockup of a verification code entry screen.">
        <p className="mock-heading">Verify your mobile number</p>
        <div className="mock-field">
          <span className="mock-field__label">Verification code</span>
          <span className="mock-field__box">123456</span>
        </div>
        <span className="mock-button">Verify</span>
      </MockupFrame>

      <h2>Step 7. Enrollment confirmed</h2>
      <p>
        When the code is verified, the screen confirms that SMS enrollment is
        complete.
      </p>
      <MockupFrame caption="Mockup of an enrollment confirmation screen.">
        <p className="mock-heading">Text messages are enabled</p>
        <p className="mock-subheading">
          Alex Example is enrolled in text messages from {ORG}. You can reply
          STOP to any message to opt out.
        </p>
      </MockupFrame>

      <h2>Opting out and reactivating</h2>
      <p>
        An enrolled adult can reply <strong>STOP</strong> to any message to opt
        out and <strong>HELP</strong> for help. After opting out, a number that
        previously completed this web enrollment can resume messages by replying{" "}
        <strong>START</strong> or <strong>UNSTOP</strong>. Reactivation by text
        is separate from initial enrollment, which takes place only through the
        signed-in web workflow described above. See the{" "}
        <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link> for details.
      </p>

      <h2>Related pages and questions</h2>
      <ul>
        <li>
          <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.privacy}>Privacy Policy</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.terms}>Terms of Service</Link>
        </li>
      </ul>
      <p>
        Questions about this workflow? Email <ContactEmailLink />.
      </p>
    </ProductPage>
  );
}
