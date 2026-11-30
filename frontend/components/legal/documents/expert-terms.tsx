import {
  Callout,
  DocLink,
  Lead,
  LI,
  P,
  Strong,
  UL,
} from "@/components/legal/legal-blocks";
import type { LegalSectionData } from "@/components/legal/types";
import { legalConfig } from "@/lib/legal";

export const expertTermsSections: LegalSectionData[] = [
  {
    id: "relationship",
    title: "Your relationship with Mockoraa",
    content: (
      <>
        <Lead>
          These Expert Terms apply in addition to the{" "}
          <DocLink href="/legal/terms">Terms &amp; Conditions</DocLink> when you
          apply to become an expert and when you conduct interviews through
          Mockoraa.
        </Lead>
        <P>
          You provide your services as an <Strong>independent professional</Strong>
          . Nothing in these terms creates an employment, agency, partnership or
          joint-venture relationship. You are not entitled to employee benefits,
          and you control how you conduct a session within the standards described
          here.
        </P>
        <P>
          You are free to work elsewhere, including for a competitor, provided you
          do not misuse Mockoraa’s confidential information or the personal data of
          candidates you meet here. You are responsible for your own taxes,
          insurance and professional obligations.
        </P>
      </>
    ),
  },
  {
    id: "application-verification",
    title: "Application and verification",
    content: (
      <>
        <P>
          Every expert application is reviewed by a person. We may check the
          professional information you provide against public sources such as your
          LinkedIn profile or an employer’s website, and we may ask for additional
          information. We may approve, decline or ask you to update an application,
          and we are not obliged to give a reason where the law does not require
          one.
        </P>
        <P>
          You confirm that everything in your application is accurate and that you
          are entitled to share it. Do not include confidential information from a
          current or former employer — for example, internal interview questions,
          unpublished compensation data or client names — in your profile,
          application or sessions.
        </P>
        <P>
          If your circumstances change — a new employer, a suspension, a
          professional sanction, a conflict of interest — tell us at{" "}
          {legalConfig.supportEmail} promptly. We may pause your profile while we
          review the change.
        </P>
      </>
    ),
  },
  {
    id: "profile",
    title: "Your public profile",
    content: (
      <>
        <P>
          Approved experts may publish a profile containing their name, photo,
          professional headline, current designation and company, years of
          experience, industries, specialisations, interview types, languages and
          timezone. This information is visible to anyone who visits Mockoraa and
          may appear in search-engine results.
        </P>
        <P>
          You choose to publish your profile and can ask us to unpublish it at any
          time. Unpublishing stops new bookings but does not remove information
          from search engines that have already indexed it, or from a candidate’s
          existing booking record.
        </P>
        <P>
          Keep your profile current. Do not use a photo that is not you, claim a
          designation you do not hold, or list an employer without permission.
        </P>
      </>
    ),
  },
  {
    id: "sessions",
    title: "Accepting and running sessions",
    content: (
      <>
        <P>
          When a candidate requests a slot, you currently have <Strong>two hours</Strong>{" "}
          to accept or decline. If you accept, the candidate must pay within one
          hour. Only accept sessions you can attend and prepare for properly.
        </P>
        <P>
          Run the session as a realistic but fair mock interview for the role and
          level the candidate has booked. Agree the format and time at the start,
          keep to the scheduled duration, and give the candidate your full
          attention. Do not take another call, browse unrelated material, or
          delegate the session to someone else.
        </P>
        <P>
          Submit your feedback report promptly, and normally within 24 hours of the
          session. The report must reflect the session you actually conducted and
          be written in professional language. Do not copy the same generic report
          across candidates.
        </P>
        <P>
          If you need to reschedule or cancel, do it as early as possible so the
          candidate is not left waiting. Repeated late cancellations may affect
          your standing on the platform. Our{" "}
          <DocLink href="/legal/refunds">Cancellation &amp; Refunds</DocLink>{" "}
          policy explains what the candidate is offered.
        </P>
      </>
    ),
  },
  {
    id: "conduct",
    title: "Conduct and quality standards",
    content: (
      <>
        <P>
          The{" "}
          <DocLink href="/legal/community-guidelines">
            Community Guidelines
          </DocLink>{" "}
          apply fully to experts. In addition:
        </P>
        <UL>
          <LI>
            Be punctual and prepared. Review the candidate’s target role and goals
            before the session.
          </LI>
          <LI>
            Give specific, actionable feedback. Explain the gap, show what a
            stronger answer looks like, and suggest what to practise next.
          </LI>
          <LI>
            Keep the session professional. Do not comment on a candidate’s
            appearance, ask personal questions unrelated to the interview, or
            initiate romantic contact.
          </LI>
          <LI>
            Never discriminate, and never make a job offer, referral or hiring
            promise in exchange for payment.
          </LI>
          <LI>
            Do not ask a candidate to move to another platform, pay you directly,
            or book you privately.
          </LI>
          <LI>
            Do not record a session unless Mockoraa enables recording and every
            participant consents. Do not use another device to capture a session.
          </LI>
          <LI>
            Do not use Mockoraa to recruit, sell coaching, or promote a business.
          </LI>
        </UL>
        <P>
          We may review feedback reports and session records to investigate a
          complaint or maintain quality. Persistent low quality, no-shows or
          guideline breaches may lead to a pause or removal from the marketplace.
        </P>
      </>
    ),
  },
  {
    id: "payments",
    title: "Pricing, payouts and taxes",
    content: (
      <>
        <P>
          The candidate price, your payout and the platform share are shown to you
          before you accept a request. We may update pricing for future bookings;
          a confirmed booking keeps the amounts shown when it was made.
        </P>
        <P>
          Your payout is released after the session is completed and the feedback
          report is submitted, subject to any review period needed to handle a
          dispute or refund. Payouts are made through the method recorded in your
          expert workspace, and you are responsible for keeping those details
          accurate.
        </P>
        <P>
          You are responsible for your income tax and for any registration your
          profession requires. Mockoraa may deduct tax at source where Indian law
          requires it, and will provide the corresponding statement. If you are
          registered for GST, provide your details so invoices can be issued
          correctly.
        </P>
        <Callout>
          <p>
            Do not accept payment outside Mockoraa for a session arranged here.
            Off-platform payment removes the candidate’s refund protection, breaks
            our safety records and is a breach of these terms.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality and personal data",
    content: (
      <>
        <P>
          Candidates trust you with sensitive career information. Use it only to
          prepare for and conduct the session you were booked for, and keep it
          confidential. Do not store candidate information in personal notes,
          spreadsheets, messaging apps or AI tools, and do not contact a candidate
          outside Mockoraa except where the candidate has agreed and the platform
          provides a channel.
        </P>
        <P>
          You may see a candidate’s name, photo, target role and practice goals,
          and the feedback you write. Treat it as personal data. Under India’s
          Digital Personal Data Protection Act, 2023, you must process it only for
          the purpose for which it was shared, keep it secure, and delete it when
          it is no longer needed or when we ask you to.
        </P>
        <P>
          Do not share candidate information with your employer, a recruiter or
          anyone else. If you become aware of a data breach involving candidate
          information, tell us at {legalConfig.privacyEmail} without delay so we can
          meet our own notification duties.
        </P>
      </>
    ),
  },
  {
    id: "ip",
    title: "Feedback, content and intellectual property",
    content: (
      <>
        <P>
          You own the feedback you write, and you grant Mockoraa a licence to
          store, display and share it with the candidate and authorised staff as
          part of the service. You also permit us to use de-identified, aggregated
          information to improve our templates and quality standards.
        </P>
        <P>
          Mockoraa owns its platform, brand, feedback template structure and
          training material. You may not copy or reuse our templates, questions or
          brand in a competing service without written permission.
        </P>
        <P>
          You must not give a candidate material that infringes someone else’s
          copyright or confidentiality obligations. If a third party claims rights
          over content you provided, tell us promptly.
        </P>
      </>
    ),
  },
  {
    id: "reviews",
    title: "Reviews and performance",
    content: (
      <>
        <P>
          Candidates may review a session. Reviews are shown to other users and
          contribute to how your profile ranks. Do not ask a candidate to change a
          review, offer an incentive for a review, or retaliate against a candidate
          for an honest one.
        </P>
        <P>
          You can respond to a review where the product allows it, but keep the
          response professional and do not disclose personal or session details.
          If a review breaches our guidelines, report it and we will review it.
        </P>
      </>
    ),
  },
  {
    id: "liability-indemnity",
    title: "Responsibility and indemnity",
    content: (
      <>
        <P>
          You are responsible for the advice you give and for your own conduct.
          Mockoraa does not supervise a session, guarantee a candidate’s outcome,
          or adopt your professional opinion as its own.
        </P>
        <P>
          You agree to indemnify Mockoraa against reasonable losses and claims
          arising from your breach of these terms, your misuse of candidate data,
          or content you provide that infringes another person’s rights. This does
          not apply to the extent the loss is caused by Mockoraa’s own negligence
          or breach.
        </P>
      </>
    ),
  },
  {
    id: "term",
    title: "Term, suspension and removal",
    content: (
      <>
        <P>
          These terms apply while you are listed as an expert on Mockoraa. You may
          stop offering sessions at any time by unpublishing your profile and
          telling us; confirmed bookings should still be honoured or rescheduled
          fairly.
        </P>
        <P>
          We may pause or remove your profile if you breach these terms or the
          Community Guidelines, if your verification is no longer accurate, if we
          are required to by law, or if your conduct creates a risk to candidates
          or the platform. Where it is safe and lawful to do so, we will explain
          the reason and give you a chance to respond. Serious misconduct may lead
          to immediate removal.
        </P>
        <P>
          Outstanding payouts for completed sessions will be settled, subject to
          any refunds owed to candidates and any amount we are required to
          withhold.
        </P>
      </>
    ),
  },
  {
    id: "general",
    title: "General",
    content: (
      <>
        <P>
          The{" "}
          <DocLink href="/legal/terms">Terms &amp; Conditions</DocLink>,{" "}
          <DocLink href="/legal/privacy">Privacy Policy</DocLink> and{" "}
          <DocLink href="/legal/community-guidelines">
            Community Guidelines
          </DocLink>{" "}
          apply alongside these Expert Terms. If there is a conflict, these Expert
          Terms prevail for the expert relationship. These terms are governed by
          Indian law, and disputes are handled as described in the Terms &amp;
          Conditions.
        </P>
        <P>
          Questions about being an expert? Email {legalConfig.supportEmail}.
          <br />
          {legalConfig.entityName} · {legalConfig.registeredAddress}
        </P>
      </>
    ),
  },
];
