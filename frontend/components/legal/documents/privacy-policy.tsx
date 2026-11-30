import {
  Callout,
  DocLink,
  ExternalDocLink,
  Lead,
  LI,
  P,
  Strong,
  SubHeading,
  Table,
  UL,
} from "@/components/legal/legal-blocks";
import type { LegalSectionData } from "@/components/legal/types";
import { legalConfig } from "@/lib/legal";

export const privacySections: LegalSectionData[] = [
  {
    id: "who-we-are",
    title: "Who we are and what this policy covers",
    content: (
      <>
        <Lead>
          Mockoraa is an interview-practice marketplace. Candidates use it to
          find and book one-to-one mock interviews with independent
          professionals. Experts use it to offer those interviews. This policy
          explains how we handle personal data while we run that service.
        </Lead>
        <P>
          For the purposes of India’s Digital Personal Data Protection Act, 2023
          (the <Strong>DPDP Act</Strong>), Mockoraa is the{" "}
          <Strong>Data Fiduciary</Strong> for the personal data described in
          this policy: we decide why it is processed and how. This policy is our
          notice under Section 5 of the DPDP Act, and it should be read with our{" "}
          <DocLink href="/legal/terms">Terms &amp; Conditions</DocLink>,{" "}
          <DocLink href="/legal/cookies">Cookie Policy</DocLink> and{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> policy.
        </P>
        <P>
          It applies to the Mockoraa website, your account, the expert
          application and review process, bookings and payments, the video
          interview room, feedback reports, reviews, support conversations and
          our emails. It does not apply to websites or services run by other
          companies, even when we link to them.
        </P>
        <P>
          Experts on Mockoraa are independent professionals, not Mockoraa
          employees. An expert may keep their own notes about a session, and
          they are responsible for personal data they hold outside the platform.
          When an expert writes a feedback report inside Mockoraa, they use our
          tools and that report is handled as part of the service described
          here.
        </P>
        <Callout title="Where the DPDP Rules stand today">
          <p>
            The Digital Personal Data Protection Rules, 2025 were notified on 13
            November 2025 and commence in phases. The core duties for
            organisations like Mockoraa — notices, consent, security, breach
            reporting, retention and data-principal rights — apply from{" "}
            {legalConfig.dpdpCoreDutiesDate}. We are building to those standards
            now, and where a practice in this policy goes further than the law
            currently requires, we follow the stricter practice.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Personal data we collect",
    content: (
      <>
        <P>
          We collect what the service needs to introduce you to the right
          interviewer, run a booking safely and give you useful feedback. The
          categories below describe everything we may hold, not what every user
          will provide.
        </P>

        <SubHeading>Account and contact details</SubHeading>
        <P>
          Your name, email address, profile picture, country, preferred
          language, account roles and status, email-verification status, and
          authentication and session records. Passwords are stored only as
          salted hashes; we never see your plain password.
        </P>

        <SubHeading>Candidate profile</SubHeading>
        <P>
          Your career stage, industry, current and target role, years of
          experience, target seniority, practice goals, profile-completion
          state, and the bookings and reviews associated with your account.
        </P>

        <SubHeading>Expert profile and verification</SubHeading>
        <P>
          Your professional headline, current designation and company, LinkedIn
          URL, introduction, work history (employers, designations, dates and
          descriptions), industries, specialisations, interview types, job roles
          and candidate levels you support, languages, timezone, and the status
          and notes from our review of your application. If you send us
          documents for verification, we process them only for that purpose and
          limit access to the review team.
        </P>

        <SubHeading>Bookings, payments and payouts</SubHeading>
        <P>
          Requested slots, interview times and timezones, duration, booking
          status history, cancellation reasons, the price snapshot for your
          booking, payment references and status, refund records, expert payout
          records, and invoices. We do not receive or store your full card
          number, CVV, UPI credentials or bank login details; those are handled
          by the payment provider.
        </P>

        <SubHeading>Interview sessions and feedback</SubHeading>
        <P>
          Session metadata such as which participants joined, join and leave
          times, connection quality and device or browser information. We also
          hold the feedback report written by your expert: overall summary,
          criteria scores, strengths, improvement areas and recommendations.
        </P>
        <P>
          Mockoraa does not record interview audio or video today. See{" "}
          <a
            href="#recordings"
            className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            interview recordings and transcripts
          </a>{" "}
          for what would change if we introduce recording.
        </P>

        <SubHeading>Reviews, communications and safety records</SubHeading>
        <P>
          Ratings and written reviews, support requests, reports of misconduct,
          moderation decisions, and records of our communications with you.
        </P>

        <SubHeading>Technical data</SubHeading>
        <P>
          IP address, browser and device type, pages viewed, referring pages,
          error and security logs, approximate location derived from IP, and
          cookie identifiers as described in our{" "}
          <DocLink href="/legal/cookies">Cookie Policy</DocLink>.
        </P>

        <Callout>
          <p>
            We do not ask for identity documents, biometric data, health data or
            financial account credentials as part of creating an account. If a
            verification step ever needs a document, we will tell you why before
            you provide it.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "how-we-collect",
    title: "How we collect personal data",
    content: (
      <UL>
        <LI>
          <Strong>Directly from you</Strong> when you register, complete a
          profile, apply to become an expert, request or pay for a booking,
          attend a session, write or receive feedback, leave a review, or
          contact support.
        </LI>
        <LI>
          <Strong>Automatically</Strong> when you use the platform — for example,
          server logs, security events, and session participation records from
          our video provider.
        </LI>
        <LI>
          <Strong>From experts you book</Strong>, who provide feedback, confirm
          attendance and may report a concern about a session.
        </LI>
        <LI>
          <Strong>From service providers</Strong> such as payment and video
          providers, who confirm a payment, a refund or that a participant
          joined a session.
        </LI>
        <LI>
          <Strong>From public professional sources</Strong> when we review an
          expert application — for example, the LinkedIn profile you give us or
          an employer’s public page — to confirm professional history.
        </LI>
        <LI>
          <Strong>From other people</Strong>, if someone contacts us about you,
          for example to report a safety issue. We will tell you about a report
          where we can do so safely.
        </LI>
      </UL>
    ),
  },
  {
    id: "why-we-use-data",
    title: "Why we use your data, and our legal grounds",
    content: (
      <>
        <P>
          Under the DPDP Act, personal data may be processed on the basis of your
          consent or a legitimate use recognised by the Act. We rely mainly on
          consent and on the legitimate use of providing a service you have
          requested. This table sets out the purposes and grounds.
        </P>
        <Table
          caption="Purposes for processing personal data and the corresponding legal grounds"
          head={["What we do", "Why", "Legal ground"]}
          rows={[
            [
              "Create and secure your account",
              "To let you sign in and keep your account safe",
              "Consent; service you requested",
            ],
            [
              "Build your profile and match you with experts",
              "To show relevant interviewers and let them prepare",
              "Consent; service you requested",
            ],
            [
              "Publish an expert profile",
              "To let candidates discover and book an expert",
              "Consent given when the expert opts to publish",
            ],
            [
              "Process bookings, payments and refunds",
              "To reserve a slot, collect payment and reconcile refunds",
              "Service you requested; legal obligation for tax and accounting",
            ],
            [
              "Run the video session and deliver feedback",
              "To provide the mock interview you booked",
              "Service you requested",
            ],
            [
              "Keep the platform safe and enforce our rules",
              "To investigate fraud, abuse, harassment and security incidents",
              "Service you requested; legal obligations under the IT Act and IT Rules, 2021",
            ],
            [
              "Send service messages",
              "To confirm bookings, changes, payment outcomes and account notices",
              "Service you requested; legal obligation",
            ],
            [
              "Send product and marketing emails",
              "To share practice tips, new experts and product updates",
              "Consent, which you can withdraw at any time",
            ],
            [
              "Meet legal, tax and regulatory duties",
              "To keep records, respond to authorities and defend legal claims",
              "Legal obligation; establishment or defence of legal claims",
            ],
            [
              "Understand and improve the product",
              "To fix errors and understand which features are used",
              "Consent for non-essential analytics; otherwise aggregated data",
            ],
          ]}
        />
        <P>
          We do not use your profile, session or feedback data for third-party
          advertising, and we do not sell personal data. We do not currently use
          interview data to train artificial-intelligence models. If we introduce
          AI-assisted features, we will update this policy and ask for consent
          where the law requires it.
        </P>
        <P>
          Expert applications are reviewed by a person, not an automated system.
          Feedback scores and reviews are one professional’s assessment of one
          practice session; they are not a hiring decision and do not create a
          record with any employer.
        </P>
      </>
    ),
  },
  {
    id: "recordings",
    title: "Interview recordings, transcripts and feedback reports",
    content: (
      <>
        <Callout tone="important" title="Recording is off today">
          <p>
            Mockoraa does not record, transcribe or store the audio or video of
            interview sessions. We receive session metadata from our video
            provider, not the content of your conversation.
          </p>
        </Callout>
        <P>
          If we introduce recording or transcription in future, we will update
          this policy and the product before it goes live, show a clear notice
          before the session begins, and obtain consent from every participant.
          We will provide a way to decline, explain where recordings are stored
          and for how long, and never publish a recording or transcript. A
          participant who declines will not be recorded.
        </P>

        <SubHeading>A recording by a participant</SubHeading>
        <P>
          No participant may record, screenshot or transcribe another person in a
          session without that person’s knowledge and consent. Our{" "}
          <DocLink href="/legal/community-guidelines">
            Community Guidelines
          </DocLink>{" "}
          treat covert recording as a serious violation. Because a session may
          contain confidential career information, consent should be explicit
          and can be withdrawn at any time.
        </P>

        <SubHeading>Feedback reports</SubHeading>
        <P>
          A feedback report is visible to the candidate it belongs to, the expert
          who wrote it, and authorised Mockoraa staff who support the session or
          resolve a dispute. Reports are not published publicly and are not
          shared with employers or recruiters. Candidates may use their own
          report for personal preparation; they may not resell it or present an
          expert’s identity as their own.
        </P>
        <P>
          Reports are retained for three years so that you can revisit your
          progress and so we can investigate complaints. See{" "}
          <a
            href="#retention"
            className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            how long we keep data
          </a>
          .
        </P>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share personal data with",
    content: (
      <>
        <Lead>
          We do not sell personal data and we do not share it for third-party
          advertising. We share only what a service needs.
        </Lead>
        <UL>
          <LI>
            <Strong>Experts you book.</Strong> Your name, profile picture, target
            role and level, practice goals and the details of the session. After
            the interview, the expert receives the feedback they wrote. Experts
            do not see your email address or other contact details unless you
            choose to share them.
          </LI>
          <LI>
            <Strong>Payment providers.</Strong> Payment references, amount and
            status are shared with our payment provider to process a payment or
            refund. Where Razorpay is enabled, it handles your payment details
            under its own{" "}
            <ExternalDocLink href="https://razorpay.com/privacy/">
              privacy policy
            </ExternalDocLink>
            . Mockoraa does not receive your card or UPI credentials.
          </LI>
          <LI>
            <Strong>Video and communication providers.</Strong> Session-room
            identifiers, participant display names and connection metadata are
            processed by our video provider, Stream, so the interview can take
            place. See{" "}
            <ExternalDocLink href="https://getstream.io/legal/privacy/">
              Stream’s privacy policy
            </ExternalDocLink>
            .
          </LI>
          <LI>
            <Strong>Infrastructure and operations providers.</Strong> Hosting,
            database, email delivery, error monitoring and customer-support tools
            process data on our instructions under contracts that limit their use
            to providing the service.
          </LI>
          <LI>
            <Strong>Verification and professional advisers.</Strong> Where
            needed to confirm an expert’s professional history, or to obtain
            legal, accounting or audit advice, we share the minimum necessary
            information.
          </LI>
          <LI>
            <Strong>Authorities and legal process.</Strong> We may disclose data
            where required by law or a valid order, or where necessary to
            investigate fraud, protect a person’s safety, or establish and defend
            legal claims. Where permitted, we will tell you about the request.
          </LI>
          <LI>
            <Strong>A buyer or successor.</Strong> If Mockoraa is reorganised,
            merged or sold, personal data may transfer as part of that
            transaction. We will require the recipient to honour this policy and
            will notify you before your data becomes subject to a different one.
          </LI>
          <LI>
            <Strong>At your direction.</Strong> For example, when you ask us to
            share a report or resolve a dispute with your expert.
          </LI>
        </UL>
        <P>
          Some providers act as independent data fiduciaries for their own
          purposes, such as fraud prevention or regulatory compliance, and their
          own policies apply to that processing.
        </P>
      </>
    ),
  },
  {
    id: "storage-transfers",
    title: "Where your data is stored and transferred",
    content: (
      <>
        <P>
          We aim to keep primary storage in India. Some service providers —
          particularly video, email and cloud infrastructure — may process data
          in other countries. The DPDP Act permits transfers outside India unless
          the Government restricts transfers to a particular country by
          notification, and we will follow any such restriction.
        </P>
        <P>
          Where data is processed outside India, we limit it to what the service
          needs and use contractual safeguards with the provider. We do not
          transfer personal data to a country or organisation that is subject to
          an applicable Government restriction.
        </P>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep personal data",
    content: (
      <>
        <P>
          We keep personal data only for as long as we need it for the purpose we
          collected it, or as long as the law requires. When a retention period
          ends, we delete or irreversibly anonymise the data. These are our
          current periods.
        </P>
        <Table
          caption="Retention periods for categories of personal data"
          head={["Category", "Retention period", "Why"]}
          rows={[
            [
              "Account and profile",
              "While your account is active, then 30 days after a verified deletion request",
              "To run your account and allow accidental-deletion recovery; backups are cleared within 90 days",
            ],
            [
              "Bookings and session metadata",
              "3 years from the last booking activity",
              "To resolve disputes, handle refunds and keep an accurate history",
            ],
            [
              "Feedback reports and reviews",
              "3 years from the session date",
              "So you can revisit your progress and we can investigate complaints",
            ],
            [
              "Payment, invoice, payout and tax records",
              "Up to 8 years",
              "Required by Indian tax and company law; kept even after account deletion",
            ],
            [
              "Support, safety and moderation records",
              "3 years from the last interaction",
              "To handle repeat abuse and defend legal claims",
            ],
            [
              "Technical and security logs",
              "180 days",
              "Security monitoring and incident investigation",
            ],
            [
              "Marketing consent records",
              "Until you withdraw consent, plus a minimal suppression record",
              "To make sure we do not contact you again",
            ],
          ]}
        />
        <P>
          We may keep aggregated or anonymised information that cannot identify
          you — for example, the number of sessions completed in a month — for
          product planning. Deleting your account removes your profile from the
          marketplace; bookings already completed remain on the expert’s record
          in a limited form so their history stays accurate.
        </P>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights under the DPDP Act",
    content: (
      <>
        <P>
          As a Data Principal, you have the rights below. To exercise any of them,
          email{" "}
          <a
            href={`mailto:${legalConfig.privacyEmail}`}
            className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            {legalConfig.privacyEmail}
          </a>{" "}
          or write to our Grievance Officer at the address in our{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> policy.
          We may ask for enough information to confirm your identity before we
          act, and we will not charge a fee.
        </P>
        <UL>
          <LI>
            <Strong>Access.</Strong> A summary of the personal data we process
            about you, the purposes, and the categories of other data fiduciaries
            with whom we have shared it, together with the ways you can exercise
            your rights.
          </LI>
          <LI>
            <Strong>Correction and completion.</Strong> Ask us to correct
            inaccurate or incomplete data. You can update most profile fields
            yourself in account settings; email us for anything you cannot edit.
          </LI>
          <LI>
            <Strong>Erasure.</Strong> Ask us to delete your personal data when it
            is no longer needed for the purpose it was collected. Some records
            must be kept for legal reasons — payment and tax records, for example
            — and we will explain what we keep and why.
          </LI>
          <LI>
            <Strong>Withdraw consent.</Strong> Withdraw consent at any time, with
            the consequences described below.
          </LI>
          <LI>
            <Strong>Nominate.</Strong> Nominate another person to exercise your
            rights in the event of your death or incapacity. Email us with the
            nominee’s details.
          </LI>
          <LI>
            <Strong>Grievance redressal.</Strong> Raise a complaint with our
            Grievance Officer. If it is not resolved, you may complain to the
            Data Protection Board of India.
          </LI>
        </UL>
        <P>
          We aim to respond to rights requests within 30 days. If we need longer,
          we will tell you why and give a new date. An authorised representative
          may act for you with written proof of authority. You can ask for this
          notice in any language listed in the Eighth Schedule to the
          Constitution, and we will provide it in that language where the DPDP
          Rules require us to.
        </P>
      </>
    ),
  },
  {
    id: "withdraw-consent",
    title: "Withdrawing consent",
    content: (
      <>
        <P>
          Where we rely on consent, you can withdraw it at any time by emailing{" "}
          {legalConfig.privacyEmail}, using the unsubscribe link in a marketing
          email, or changing the relevant setting in your account. Withdrawal
          does not affect processing that happened before it.
        </P>
        <P>
          Some processing is necessary to provide the service. If you withdraw
          consent for the data needed to run your account or a booking, we may
          not be able to continue providing that service. We will explain the
          consequence before acting, and you can choose to delete your account
          instead. Records we must keep by law — or need to establish or defend a
          legal claim — may be retained on that legal basis.
        </P>
        <P>
          Withdrawing marketing consent never affects your ability to use
          Mockoraa or attend a booked interview.
        </P>
      </>
    ),
  },
  {
    id: "security",
    title: "How we protect personal data",
    content: (
      <>
        <P>
          We use technical and organisational safeguards appropriate to the
          sensitivity of the data: encrypted connections, hashed passwords,
          least-privilege access, audit logs, vendor review, and backups with
          restricted access. Staff access to feedback, payments and verification
          records is limited to those who need it.
        </P>
        <P>
          If a personal data breach occurs, we will notify the Data Protection
          Board of India without delay and within 72 hours of becoming aware,
          where the DPDP Rules require it, and we will notify affected users
          without delay with the information they need to protect themselves. We
          will also meet our incident-reporting duties to CERT-In and other
          authorities.
        </P>
        <P>
          No online service can be completely secure. If you believe your
          account or a session has been compromised, contact{" "}
          {legalConfig.supportEmail} immediately so we can help.
        </P>
      </>
    ),
  },
  {
    id: "children",
    title: "Children and young people",
    content: (
      <>
        <P>
          Mockoraa is a service for adults preparing for their careers. You must
          be at least 18 years old to create an account or book an interview. We
          do not knowingly collect personal data from anyone under 18, and we do
          not use children’s data for tracking, behavioural monitoring or targeted
          advertising.
        </P>
        <P>
          If you believe someone under 18 has created an account, contact{" "}
          {legalConfig.privacyEmail} and we will investigate and delete the
          account. If we ever extend the service to people under 18, we will
          update this policy and obtain verifiable parental consent as the DPDP
          Act requires.
        </P>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and similar technologies",
    content: (
      <P>
        We use a small number of cookies and similar technologies to keep you
        signed in, protect your account and remember basic preferences. The{" "}
        <DocLink href="/legal/cookies">Cookie Policy</DocLink> lists the
        categories we use and how to control them in your browser.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <>
        <P>
          We review this policy as the product changes and as India’s data
          protection framework develops. When we make a material change, we will
          update the date and version at the top of this page and notify you by
          email or in-app before the change takes effect. If the change needs
          fresh consent, we will ask for it.
        </P>
        <P>
          Previous versions are available on request from{" "}
          {legalConfig.privacyEmail}. This policy is published in English; if we
          provide a translation, the English version prevails to the extent
          permitted by law.
        </P>
      </>
    ),
  },
  {
    id: "contact",
    title: "How to contact us",
    content: (
      <>
        <P>
          For privacy questions, rights requests or a concern about how your data
          has been handled, contact our privacy team at{" "}
          <a
            href={`mailto:${legalConfig.privacyEmail}`}
            className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
          >
            {legalConfig.privacyEmail}
          </a>
          . For a formal complaint, use the Grievance Officer details in our{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> policy.
        </P>
        <P>
          {legalConfig.entityName}
          <br />
          {legalConfig.registeredAddress}
          <br />
          {legalConfig.brand} · {legalConfig.supportEmail}
        </P>
      </>
    ),
  },
];
