import type { Metadata } from "next";
import { Button, Link } from "@carbon/react";
import { Callout, ContactEmailLink } from "@/components/ProductBits";
import { ProductPage } from "@/components/ProductPage";
import { pageMetadata } from "@/lib/seo";
import { YSS, YSS_PATHS } from "@/lib/youth-sports-site";

export const metadata: Metadata = pageMetadata({
  title: "Youth Sports Site Support",
  description:
    "How to contact JASADA, LLC for Youth Sports Site product support, privacy questions, data deletion requests and text message help.",
  path: YSS_PATHS.support,
});

export default function SupportPage() {
  return (
    <ProductPage
      current={YSS_PATHS.support}
      title="Youth Sports Site Support"
      lead="How to reach JASADA about Youth Sports Site."
    >
      <h2>Contact us</h2>
      <p>
        For any of the topics below, email <ContactEmailLink />.
      </p>
      <ul>
        <li>General questions about {YSS.name}</li>
        <li>Product support</li>
        <li>Privacy questions</li>
        <li>Data deletion requests</li>
        <li>Help with text messages</li>
      </ul>
      <Button kind="primary" href={`mailto:${YSS.contactEmail}`}>
        Email us
      </Button>

      <h2>What to include</h2>
      <p>
        Tell us which topic your message is about and, if it relates to a
        participating organization, which organization. Please do not include
        passwords or other sensitive information in your email.
      </p>

      <h2>Participating organizations</h2>
      <p>
        Each participating organization runs its own program. For questions
        about a team, schedule or program decision, contact your organization
        directly. JASADA can help with questions about the platform itself.
      </p>

      <h2>Text message help</h2>
      <Callout title="Quick reference">
        <ul>
          <li>
            Reply <strong>STOP</strong> to any text message to opt out.
          </li>
          <li>
            Reply <strong>HELP</strong> to any text message for help.
          </li>
          <li>
            If you previously opted out, reply <strong>START</strong> or{" "}
            <strong>UNSTOP</strong> to resume messages.
          </li>
          <li>Message frequency varies. Message and data rates may apply.</li>
        </ul>
      </Callout>
      <p>
        You can also email <ContactEmailLink /> for help. For details, see the{" "}
        <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link>.
      </p>

      <h2>Privacy and deletion requests</h2>
      <p>
        To ask a privacy question or request deletion of information, email{" "}
        <ContactEmailLink />. See the{" "}
        <Link href={YSS_PATHS.privacy}>Privacy Policy</Link> for how information
        is handled.
      </p>

      <h2>Policies</h2>
      <ul>
        <li>
          <Link href={YSS_PATHS.privacy}>Privacy Policy</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.terms}>Terms of Service</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.smsTerms}>SMS Terms</Link>
        </li>
        <li>
          <Link href={YSS_PATHS.smsOptIn}>SMS Opt-In Demonstration</Link>
        </li>
      </ul>
    </ProductPage>
  );
}
