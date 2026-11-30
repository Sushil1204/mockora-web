import {
  Callout,
  DocLink,
  Lead,
  LI,
  P,
  SubHeading,
  Table,
  UL,
} from "@/components/legal/legal-blocks";
import type { LegalSectionData } from "@/components/legal/types";
import { legalConfig } from "@/lib/legal";

export const refundSections: LegalSectionData[] = [
  {
    id: "scope",
    title: "What this policy covers",
    content: (
      <>
        <Lead>
          This policy explains what happens when a booked mock interview is
          cancelled, rescheduled, missed or cannot go ahead, and when you can ask
          for a refund.
        </Lead>
        <P>
          It applies to candidates who pay for a session and to experts who receive
          a payout. It forms part of our{" "}
          <DocLink href="/legal/terms">Terms &amp; Conditions</DocLink>. Nothing
          here removes a right you have under the Consumer Protection Act, 2019.
        </P>
      </>
    ),
  },
  {
    id: "summary",
    title: "The short version",
    content: (
      <Table
        caption="Summary of cancellation and refund outcomes"
        head={["What happened", "What you can expect"]}
        rows={[
          [
            "You cancel 24 hours or more before the session",
            "Full refund of the amount you paid",
          ],
          [
            "You cancel less than 24 hours before the session",
            "We review the request; a reschedule may be offered at the expert’s discretion",
          ],
          [
            "The expert cancels or does not attend",
            "Full refund, or a free reschedule with the same or another expert",
          ],
          [
            "You miss the session or arrive more than 10 minutes late",
            "No refund; the expert may end the session",
          ],
          [
            "A technical failure prevents the session",
            "Reschedule first; a full refund if we cannot arrange one",
          ],
          [
            "The session was completed",
            "No refund, unless there was a serious service failure",
          ],
        ]}
      />
    ),
  },
  {
    id: "how-to-cancel",
    title: "How to cancel or ask for a refund",
    content: (
      <>
        <P>
          Email {legalConfig.supportEmail} with your booking reference and what
          you would like to do — cancel, reschedule or request a refund. If your
          booking page offers a cancel action, you can use it there instead.
        </P>
        <P>
          Tell us as early as possible. For a refund request after the session, we
          need the reason and any supporting information, such as a screenshot of
          a connection error or the time the expert did not join.
        </P>
        <P>
          Do not raise a chargeback with your bank before contacting us. A
          chargeback can take longer and may suspend your account while it is
          investigated.
        </P>
      </>
    ),
  },
  {
    id: "before-session",
    title: "Cancelling before the session",
    content: (
      <>
        <SubHeading>Cancelling 24 hours or more before the session</SubHeading>
        <P>
          You receive a full refund of the amount paid for the session. If you
          would rather move the booking, we will help you find another slot with
          the same expert, subject to availability, or another expert if that is
          easier.
        </P>

        <SubHeading>Cancelling less than 24 hours before the session</SubHeading>
        <P>
          Experts set aside the time and prepare for the interview, so a late
          cancellation may not be refundable. We will still review your request.
          If the expert agrees to reschedule, your payment stays with the new
          booking. If they cannot, we may offer a partial refund or credit at our
          discretion, taking into account the notice given and the reason.
        </P>

        <SubHeading>Before the expert accepts</SubHeading>
        <P>
          If your request has not been accepted, or you have not completed payment
          within the one-hour window, the booking expires and no charge is made. A
          completed payment is held against the confirmed booking only.
        </P>
      </>
    ),
  },
  {
    id: "expert-cancels",
    title: "If the expert cancels or does not attend",
    content: (
      <>
        <P>
          If an expert declines, cancels or does not join within a reasonable time
          (normally 10 minutes after the start), you are entitled to a full refund
          of the session price. You may also choose a free reschedule with the same
          expert or, if you prefer, another expert.
        </P>
        <P>
          Repeat cancellations and no-shows affect an expert’s standing on the
          platform. Tell us if an expert asks you to cancel so they can avoid a
          penalty — that is a breach of our rules.
        </P>
      </>
    ),
  },
  {
    id: "no-show",
    title: "If you miss the session",
    content: (
      <>
        <P>
          If you do not join, or join more than 10 minutes late, the expert may end
          the session and the booking is treated as a no-show. A no-show is not
          refundable, because the expert’s time was reserved and cannot be filled
          at short notice.
        </P>
        <P>
          If you are running late, message the expert through the session room or
          contact support immediately. Where the expert agrees to wait, the session
          still ends at the scheduled time and does not extend beyond it.
        </P>
      </>
    ),
  },
  {
    id: "completed",
    title: "Completed sessions",
    content: (
      <>
        <P>
          Once a session has taken place, the fee is earned and is not refundable
          simply because the feedback was not what you hoped for, the interview felt
          difficult, or you disagree with an assessment. Mock interviews are
          designed to be challenging.
        </P>
        <P>
          We will review a refund for a completed session where there was a
          serious service failure — for example, the expert did not conduct an
          interview, left early without explanation, behaved abusively, or never
          provided the promised feedback report. Outcomes depend on the evidence,
          and we may offer a partial refund or a replacement session.
        </P>
      </>
    ),
  },
  {
    id: "technical",
    title: "Technical problems",
    content: (
      <>
        <P>
          If a platform or video-provider failure prevents the session from taking
          place, contact us the same day. We will verify the issue and offer a free
          reschedule. If a reschedule is not possible within a reasonable time, you
          receive a full refund.
        </P>
        <P>
          Problems with your own device, camera, microphone or internet connection
          are your responsibility. We will still try to help — for example by
          allowing a short grace period — but a session that cannot proceed because
          of your equipment or connection is not normally refundable. Please run a
          connection check before you join.
        </P>
      </>
    ),
  },
  {
    id: "processing",
    title: "How refunds are processed",
    content: (
      <>
        <UL>
          <LI>
            Approved refunds are returned to the original payment method. We cannot
            send a refund to a different card, bank account or person.
          </LI>
          <LI>
            We aim to initiate an approved refund within 5–7 business days. Your
            bank or payment provider may take a further 5–10 business days to
            credit it; that timing is outside our control.
          </LI>
          <LI>
            Any platform fee shown at checkout is refunded when the session did not
            take place because of the expert or Mockoraa. Where a refund is
            discretionary, the fee may be retained to cover payment costs.
          </LI>
          <LI>
            If a payment was made in a currency other than INR, exchange-rate
            differences and bank charges are set by your bank and are not refunded
            by Mockoraa.
          </LI>
          <LI>
            Refunds are recorded against the original booking so both you and our
            support team can see the outcome.
          </LI>
        </UL>
        <Callout>
          <p>
            If your account has an outstanding balance, a chargeback or an
            unresolved dispute, we may set off a refund against that amount before
            returning the remainder.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "disputes",
    title: "If you disagree with our decision",
    content: (
      <>
        <P>
          Reply to our decision email and ask for a second review. A different
          member of the team will look at the booking, the session records and any
          evidence from both sides. We aim to complete a review within 15 days.
        </P>
        <P>
          If you are still unhappy, you can use our{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> process,
          contact the National Consumer Helpline, or approach the appropriate
          consumer commission. We will not penalise you for exercising a legal
          right.
        </P>
      </>
    ),
  },
  {
    id: "experts",
    title: "Cancellations by experts",
    content: (
      <P>
        When a session is cancelled by the expert or cannot proceed for a reason
        attributed to them, we do not pay the expert for that session and may
        recover any payout already released. Repeated issues may lead to a pause
        or removal from the marketplace under the{" "}
        <DocLink href="/legal/expert-terms">Expert Terms</DocLink>. Experts should
        read those terms for the standards that apply to their availability and
        cancellations.
      </P>
    ),
  },
  {
    id: "changes-contact",
    title: "Changes and contact",
    content: (
      <>
        <P>
          We may update this policy as the booking flow and payment options change.
          The date and version at the top of the page show the current version, and
          a material change will be notified before it applies to a new booking.
        </P>
        <P>
          For a cancellation, refund or booking question, email{" "}
          {legalConfig.supportEmail} with your booking reference. For a formal
          complaint, use our{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> process.
        </P>
      </>
    ),
  },
];
