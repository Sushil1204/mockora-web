import {
  Callout,
  DocLink,
  Lead,
  LI,
  P,
  Strong,
  Table,
  UL,
} from "@/components/legal/legal-blocks";
import type { LegalSectionData } from "@/components/legal/types";
import { legalConfig } from "@/lib/legal";

export const cookieSections: LegalSectionData[] = [
  {
    id: "what-are-cookies",
    title: "What cookies are",
    content: (
      <>
        <Lead>
          Cookies are small text files that a website stores on your browser or
          device. They let a site remember something between page loads — such as
          whether you are signed in.
        </Lead>
        <P>
          This policy explains the cookies and similar technologies (including
          local storage and device identifiers) that Mockoraa uses, why we use
          them, and how you can control them. It should be read with our{" "}
          <DocLink href="/legal/privacy">Privacy Policy</DocLink>.
        </P>
      </>
    ),
  },
  {
    id: "cookies-we-use",
    title: "The cookies we use",
    content: (
      <>
        <P>
          Mockoraa keeps cookies to a minimum. At the time of publication, we use
          only technologies that are necessary to operate and secure your account.
        </P>
        <Table
          caption="Categories of cookies used by Mockoraa"
          head={["Category", "What it does", "Can you turn it off?"]}
          rows={[
            [
              "Strictly necessary",
              "Keeps you signed in, maintains your session and routes requests to the correct account",
              "No — the platform cannot work without it",
            ],
            [
              "Security",
              "Helps detect unusual sign-in activity, prevent cross-site request forgery and protect forms",
              "No — needed to keep accounts safe",
            ],
            [
              "Preferences",
              "Remembers basic choices such as your preferred language or dismissed notices",
              "Yes, through your browser; some preferences reset",
            ],
          ]}
        />
        <P>
          We do not currently use advertising cookies, cross-site tracking pixels,
          or third-party analytics cookies. If we introduce analytics that is not
          strictly necessary, we will update this policy and, where the law
          requires it, ask for your consent before setting those cookies.
        </P>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Cookies from our service providers",
    content: (
      <>
        <P>
          Some pages load technology from providers we use to run the service.
          These providers may set their own cookies or device identifiers when you
          interact with their part of the page:
        </P>
        <UL>
          <LI>
            <Strong>Payments.</Strong> When you start a payment, our payment
            provider may load its checkout and set cookies to process the payment,
            prevent fraud and remember your selection. Those cookies are controlled
            by the provider and are subject to its own policy.
          </LI>
          <LI>
            <Strong>Video sessions.</Strong> The interview room is provided by our
            video partner. It may store session identifiers or use local storage to
            connect your camera, microphone and call. It does not set advertising
            cookies through Mockoraa.
          </LI>
          <LI>
            <Strong>Security and infrastructure.</Strong> Our hosting and security
            providers may process request identifiers and IP addresses to protect
            the platform from abuse.
          </LI>
        </UL>
        <P>
          We do not control a third party’s cookies. Please read the provider’s
          cookie or privacy notice, linked from the payment or session screen, for
          details.
        </P>
      </>
    ),
  },
  {
    id: "managing",
    title: "How to control cookies",
    content: (
      <>
        <P>
          You can manage or delete cookies in your browser settings. Most browsers
          let you block all cookies, block third-party cookies, or clear cookies
          when you close the window. The help section of your browser explains
          how.
        </P>
        <P>
          If you block strictly necessary cookies, you will not be able to sign in
          or complete a booking. Clearing cookies signs you out of Mockoraa. On
          mobile, your device settings may also let you limit ad tracking; we do
          not use advertising identifiers today.
        </P>
        <P>
          If we add optional cookies in future, we will provide a way to accept or
          reject them without blocking the rest of the site, and we will remember
          your choice.
        </P>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long cookies last",
    content: (
      <P>
        Session cookies are deleted when you close your browser. Persistent
        cookies, such as a “remember me” preference, stay for a limited period
        shown in the cookie itself — typically no longer than the period for which
        you remain signed in. Security cookies expire automatically. We do not keep
        cookies longer than the purpose requires.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    content: (
      <>
        <Callout>
          <p>
            This policy describes our current setup. If we introduce new
            categories of cookies, we will update this page, change the version
            and date, and provide any notice or choice the law requires before the
            new cookies are used.
          </p>
        </Callout>
        <P>
          Questions about cookies or privacy? Email {legalConfig.privacyEmail} or
          use our <DocLink href="/legal/grievance">Grievance Redressal</DocLink>{" "}
          process.
        </P>
      </>
    ),
  },
];
