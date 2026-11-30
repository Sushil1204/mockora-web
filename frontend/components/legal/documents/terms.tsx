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

export const termsSections: LegalSectionData[] = [
  {
    id: "acceptance",
    title: "Acceptance of these terms",
    content: (
      <>
        <Lead>
          These Terms &amp; Conditions are a legal agreement between you and
          Mockoraa. They apply when you visit the platform, create an account,
          book a mock interview or offer interviews as an expert.
        </Lead>
        <P>
          By creating an account, making a booking or using the platform, you
          confirm that you have read and agree to these terms, our{" "}
          <DocLink href="/legal/privacy">Privacy Policy</DocLink>,{" "}
          <DocLink href="/legal/community-guidelines">
            Community Guidelines
          </DocLink>{" "}
          and{" "}
          <DocLink href="/legal/refunds">Cancellation &amp; Refunds</DocLink>{" "}
          policy. If you do not agree, please do not use Mockoraa.
        </P>
        <P>
          If you use Mockoraa for an organisation, you confirm that you have
          authority to accept these terms for it. If you are an expert, the{" "}
          <DocLink href="/legal/expert-terms">Expert Terms</DocLink> also apply.
        </P>
      </>
    ),
  },
  {
    id: "definitions",
    title: "What the words in these terms mean",
    content: (
      <UL>
        <LI>
          <Strong>Mockoraa, we, us</Strong> means the operator of the Mockoraa
          platform identified in the contact section.
        </LI>
        <LI>
          <Strong>Platform</Strong> means the Mockoraa website, applications,
          booking flow, video session room, feedback reports and support
          channels.
        </LI>
        <LI>
          <Strong>Candidate</Strong> means a person who uses the platform to
          practise interviews or book a session.
        </LI>
        <LI>
          <Strong>Expert</Strong> means an independent professional whose
          application has been approved and who offers mock interviews through
          the platform.
        </LI>
        <LI>
          <Strong>Session</Strong> means a scheduled one-to-one mock interview
          between a candidate and an expert.
        </LI>
        <LI>
          <Strong>Feedback report</Strong> means the structured assessment an
          expert submits after a session.
        </LI>
        <LI>
          <Strong>Content</Strong> means text, images, video, audio, reviews,
          feedback and other material made available on the platform.
        </LI>
      </UL>
    ),
  },
  {
    id: "eligibility",
    title: "Eligibility and your account",
    content: (
      <>
        <P>
          You must be at least 18 years old and legally able to enter into a
          contract to use Mockoraa. You must provide accurate, current
          information and keep it up to date, including your name, email address
          and professional details.
        </P>
        <P>
          You are responsible for activity under your account and for keeping
          your sign-in credentials confidential. Do not share your account, create
          multiple accounts to avoid a suspension, or impersonate anyone. Tell us
          immediately at {legalConfig.supportEmail} if you think your account has
          been accessed without permission.
        </P>
        <P>
          We may ask you to verify your email address or other details. An expert
          account is only activated after our review of the expert application.
        </P>
      </>
    ),
  },
  {
    id: "marketplace-role",
    title: "Mockoraa is a marketplace, not an employer",
    content: (
      <>
        <P>
          Mockoraa operates an online platform that connects candidates with
          independent experts. We are not an employment agency, recruitment firm
          or career consultancy, and we are not a party to the professional
          relationship between a candidate and an expert.
        </P>
        <P>
          Experts are independent professionals. They are not our employees,
          agents or partners, and they are solely responsible for the advice,
          assessment and feedback they give. Expert profiles, availability and
          pricing are set by the expert or the platform as displayed, and a
          session is confirmed only when the expert accepts the request and
          payment is completed.
        </P>
        <P>
          Mockoraa does not promise that a session will lead to a job, interview
          invitation, promotion or any particular outcome. Feedback is one
          professional’s view, offered for practice and development. Hiring and
          employment decisions are made solely by employers.
        </P>
        <Callout>
          <p>
            We take reasonable steps to review expert applications, but a review
            confirms the information available to us at that time. It is not a
            background check, a guarantee of quality, or an endorsement of any
            advice an expert gives.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "bookings",
    title: "Booking a mock interview",
    content: (
      <>
        <P>
          You choose an expert and a slot, then send a booking request. The expert
          currently has <Strong>two hours</Strong> to accept or decline. If they
          accept, the slot is held for you and you must complete payment within{" "}
          <Strong>one hour</Strong> of approval. If the request is declined or
          the time limits pass, the booking expires and the slot is released.
        </P>
        <P>
          These windows may change as the product develops; the deadline that
          applies to your booking is the one shown in your booking details.
        </P>
        <P>
          You are responsible for checking the timezone shown at checkout. A
          session runs for the duration displayed at booking. Please join on time
          from a quiet place with a working camera, microphone and connection; a
          late start does not extend the session.
        </P>
        <P>
          A booking may be cancelled by you, the expert or us in limited
          circumstances. The{" "}
          <DocLink href="/legal/refunds">Cancellation &amp; Refunds</DocLink>{" "}
          policy explains what happens to your payment.
        </P>
      </>
    ),
  },
  {
    id: "pricing-payments",
    title: "Prices, taxes and payments",
    content: (
      <>
        <P>
          Prices are shown in Indian Rupees (INR) before you confirm a booking,
          together with any applicable taxes and fees. The amount you pay is the
          amount shown at checkout for that booking.
        </P>
        <P>
          Payments are processed by a third-party payment provider. By paying, you
          also agree to that provider’s terms. We do not store your full card,
          UPI or bank credentials. A payment is complete only when the provider
          confirms it; a failed payment does not confirm your booking.
        </P>
        <P>
          You are responsible for any charges your bank or card issuer applies.
          If a payment is reversed or charged back without a valid reason, we may
          suspend the booking and recover the amount, subject to your rights under
          applicable consumer law.
        </P>
      </>
    ),
  },
  {
    id: "cancellations",
    title: "Cancellations and refunds",
    content: (
      <P>
        Cancellations, rescheduling, no-shows and refunds are governed by our{" "}
        <DocLink href="/legal/refunds">Cancellation &amp; Refunds</DocLink>{" "}
        policy, which forms part of these terms. Nothing in that policy takes away
        a right you have under the Consumer Protection Act, 2019.
      </P>
    ),
  },
  {
    id: "candidate-responsibilities",
    title: "Your responsibilities as a candidate",
    content: (
      <UL>
        <LI>
          Give accurate profile and booking information, and use the platform for
          your own interview preparation.
        </LI>
        <LI>
          Treat experts with respect. Do not harass, threaten, discriminate
          against or record an expert without their consent.
        </LI>
        <LI>
          Do not ask an expert to help you cheat in a live interview, sit an
          assessment for you, or provide answers to a current employer’s
          interview process.
        </LI>
        <LI>
          Keep session links, feedback reports and any confidential material
          shared by an expert for your personal use. Do not resell or publish
          them.
        </LI>
        <LI>
          Pay the agreed price through the platform. Do not ask an expert to take
          a session or payment off-platform, and do not offer to pay them
          directly.
        </LI>
      </UL>
    ),
  },
  {
    id: "expert-responsibilities",
    title: "Expert responsibilities",
    content: (
      <>
        <P>
          Experts must meet the additional requirements in the{" "}
          <DocLink href="/legal/expert-terms">Expert Terms</DocLink>, including
          accurate professional information, respectful conduct, confidentiality
          and honest feedback.
        </P>
        <P>
          Experts must not discriminate against candidates, make false promises
          about jobs, ask for payment outside the platform, or use confidential
          information from their employer or a candidate’s session for any other
          purpose. An expert must decline a session where they have a conflict of
          interest, such as being the candidate’s current hiring manager.
        </P>
      </>
    ),
  },
  {
    id: "session-conduct",
    title: "Session conduct and recording",
    content: (
      <>
        <P>
          Sessions take place over video using a third-party provider. Be
          punctual, courteous and honest. Only the booked candidate may attend
          unless the expert agrees otherwise. Do not join from a public place
          where the conversation can be overheard, and do not bring a third party
          into the session without telling the other participant.
        </P>
        <P>
          Mockoraa does not record sessions today. Neither candidates nor experts
          may record, screenshot, transcribe or broadcast a session without the
          other participant’s knowledge and consent. Where consent is given, it
          may be withdrawn at any time, and the recording must be used only for
          the purpose agreed. Covert recording is a serious breach of these terms
          and our Community Guidelines.
        </P>
        <P>
          We may end a session that becomes unsafe, abusive or is being used for
          a prohibited purpose. If you feel unsafe during a session, leave the
          call and report it to {legalConfig.supportEmail}.
        </P>
      </>
    ),
  },
  {
    id: "content-ip",
    title: "Content and intellectual property",
    content: (
      <>
        <P>
          The Mockoraa name, logo, design, software, text and the structure of
          our feedback templates belong to Mockoraa or its licensors. You may use
          the platform for its intended purpose, but you may not copy, scrape,
          resell, reverse-engineer or create a competing service from it without
          our written permission.
        </P>
        <P>
          You keep ownership of the content you create, such as your profile
          text, messages and reviews. You grant Mockoraa a non-exclusive,
          royalty-free, worldwide licence to host, display, format and share that
          content as needed to run the platform — for example, showing your
          public expert profile to candidates or your feedback report to you.
        </P>
        <P>
          An expert owns the feedback report they write, subject to the
          candidate’s right to access and use it for personal preparation.
          Mockoraa may use aggregated, de-identified information to improve its
          templates and service.
        </P>
        <P>
          If you believe content on Mockoraa infringes your rights, email{" "}
          {legalConfig.legalEmail} with the details and supporting material. We
          will review the notice and may remove content while we investigate.
        </P>
      </>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    content: (
      <>
        <P>
          The{" "}
          <DocLink href="/legal/community-guidelines">
            Community Guidelines
          </DocLink>{" "}
          set out the behaviour we expect and are part of these terms. In
          addition, you must not:
        </P>
        <UL>
          <LI>
            use the platform for anything unlawful, fraudulent or deceptive, or
            to promote hatred, violence or discrimination;
          </LI>
          <LI>
            upload malware, attempt to gain unauthorised access, probe our
            systems, or interfere with other users’ sessions;
          </LI>
          <LI>
            scrape, harvest or automate access to profiles, experts or reports
            without our written permission;
          </LI>
          <LI>
            post fake reviews, manipulate ratings, or create accounts to
            circumvent a suspension;
          </LI>
          <LI>
            share another person’s private information, or confidential employer
            material, without authorisation;
          </LI>
          <LI>
            use the platform to recruit candidates for a fee, sell interview
            questions, or offer academic cheating services.
          </LI>
        </UL>
        <P>
          We may remove content that breaches these rules and report serious
          misconduct to the appropriate authority.
        </P>
      </>
    ),
  },
  {
    id: "reviews",
    title: "Reviews and ratings",
    content: (
      <P>
        Reviews must be based on a real session and reflect your honest
        experience. Do not post a review to pressure an expert, and do not offer
        anything in exchange for a review. We may remove a review that breaches
        our guidelines, is unlawful, or was not written by the person who attended
        the session, and we will tell you if we do. We do not edit the substance
        of a genuine review.
      </P>
    ),
  },
  {
    id: "suspension",
    title: "Suspension and termination",
    content: (
      <>
        <P>
          You may stop using Mockoraa at any time and request deletion of your
          account. We may suspend or terminate an account, remove content or
          cancel a booking if we reasonably believe these terms or our guidelines
          have been breached, if we are required to by law, or if an account
          creates a risk to another person or to the platform.
        </P>
        <P>
          Where it is safe and lawful to do so, we will tell you the reason and
          give you a chance to respond. Serious cases — violence, fraud, covert
          recording, or harm to a minor — may result in immediate suspension
          without prior notice. Bookings affected by a suspension will be handled
          under the Cancellation &amp; Refunds policy.
        </P>
        <P>
          Provisions that by their nature should survive termination — including
          payment obligations, intellectual property, disclaimers, liability and
          dispute resolution — continue to apply.
        </P>
      </>
    ),
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    content: (
      <>
        <P>
          We work to keep Mockoraa available and accurate, but the platform is
          provided on an “as available” basis. We do not warrant uninterrupted or
          error-free operation, that a video connection will always work, or that
          an expert’s feedback will meet your expectations.
        </P>
        <P>
          Expert profiles, opinions and feedback are provided by independent
          professionals. Mockoraa does not verify every statement an expert makes
          and is not responsible for career decisions you take based on a
          session. Nothing on the platform is legal, medical, financial or
          immigration advice.
        </P>
        <P>
          Nothing in these terms excludes a warranty or right that cannot be
          excluded under Indian law, including your rights under the Consumer
          Protection Act, 2019.
        </P>
      </>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    content: (
      <>
        <P>
          To the extent permitted by law, Mockoraa is not liable for indirect,
          incidental or consequential loss, loss of opportunity, loss of profits,
          or loss of data arising from your use of the platform, an expert’s
          advice, or a session that could not take place for reasons outside our
          control.
        </P>
        <P>
          Where liability cannot be excluded, our total liability for a claim
          relating to a booking is limited to the amount you paid for that
          booking. For claims not relating to a booking, our total liability is
          limited to the greater of the amount you paid us in the twelve months
          before the claim or ₹5,000.
        </P>
        <P>
          These limits do not apply to fraud, wilful misconduct, death or personal
          injury caused by our negligence, or any liability that Indian law does
          not allow us to limit. If you are a consumer, you keep all rights and
          remedies available under the Consumer Protection Act, 2019.
        </P>
      </>
    ),
  },
  {
    id: "indemnity",
    title: "Indemnity",
    content: (
      <P>
        You agree to indemnify Mockoraa and its officers, employees and
        contractors against reasonable losses, claims and costs arising from your
        breach of these terms, your unlawful use of the platform, or content you
        post that infringes another person’s rights. This does not apply to the
        extent a loss is caused by our own negligence or breach, and it does not
        limit your rights as a consumer.
      </P>
    ),
  },
  {
    id: "third-parties",
    title: "Third-party services and links",
    content: (
      <P>
        Mockoraa uses third-party providers for payments, video, hosting and
        communications, and may link to other websites. Those services have their
        own terms and privacy policies. We are not responsible for a third
        party’s content or practices, but we choose providers carefully and will
        help you resolve an issue that starts on our platform.
      </P>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <P>
        We may update these terms as the service evolves or the law changes. The
        date and version at the top of this page show the current version. For a
        material change, we will give notice by email or in-app before it takes
        effect. If you do not agree to a change, you may stop using Mockoraa and
        close your account; bookings already confirmed remain governed by the
        terms in force when they were made.
      </P>
    ),
  },
  {
    id: "law-disputes",
    title: "Governing law and disputes",
    content: (
      <>
        <P>
          These terms are governed by the laws of India. Subject to the paragraph
          below, the courts at {legalConfig.jurisdiction} have exclusive
          jurisdiction over disputes arising from these terms or the platform.
        </P>
        <P>
          Before going to court, please raise the issue with our Grievance Officer
          using the process in our{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> policy.
          We will try to resolve it within the timelines stated there. Nothing in
          this section prevents you from approaching a consumer commission, the
          National Consumer Helpline, or any other authority that has jurisdiction
          under Indian law.
        </P>
      </>
    ),
  },
  {
    id: "consumer-disclosures",
    title: "Marketplace and consumer disclosures",
    content: (
      <>
        <P>
          Mockoraa provides an online marketplace for interview-practice
          services. We aim to give you the information you need before you pay:
          the expert’s professional details, the session duration, the price and
          applicable taxes, the cancellation terms, and how to reach our Grievance
          Officer. If any of that information is missing or unclear, ask us before
          booking.
        </P>
        <P>
          The Consumer Protection (E-Commerce) Rules, 2020 apply to the
          marketplace, and amendments notified in 2026 take effect from{" "}
          {legalConfig.ecommerceRulesDate}. We will update our disclosures and
          processes to meet those obligations as they commence. Our{" "}
          <DocLink href="/legal/grievance">Grievance Redressal</DocLink> policy
          explains how to complain about a product or service, and we acknowledge
          consumer complaints within 48 hours and aim to resolve them within one
          month.
        </P>
      </>
    ),
  },
  {
    id: "general",
    title: "General",
    content: (
      <UL>
        <LI>
          If any part of these terms is found to be unenforceable, the rest
          continues to apply.
        </LI>
        <LI>
          A delay in enforcing a right is not a waiver of that right.
        </LI>
        <LI>
          You may not assign your rights under these terms without our written
          consent. We may assign our rights to a successor as part of a
          reorganisation, provided your rights are not reduced.
        </LI>
        <LI>
          These terms, the Privacy Policy, the Community Guidelines, the Expert
          Terms and the Cancellation &amp; Refunds policy form the entire
          agreement between you and Mockoraa about the platform.
        </LI>
        <LI>
          Notices to you may be sent to the email address on your account. Notices
          to us must be sent to {legalConfig.legalEmail} and, for formal legal
          notices, also by post to our registered office.
        </LI>
        <LI>
          We are not liable for a delay caused by an event beyond our reasonable
          control, such as a network outage, natural disaster or government
          action.
        </LI>
      </UL>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <>
        <P>
          Questions about these terms? Email {legalConfig.supportEmail}. For
          complaints and escalation, use our{" "}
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
