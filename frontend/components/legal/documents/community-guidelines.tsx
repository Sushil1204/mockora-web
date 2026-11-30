import {
  Callout,
  DocLink,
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

export const communityGuidelinesSections: LegalSectionData[] = [
  {
    id: "why",
    title: "Why these guidelines exist",
    content: (
      <>
        <Lead>
          A mock interview asks someone to be vulnerable: to be assessed, to
          make mistakes and to hear where they fall short. That only works when
          both people feel safe, respected and able to speak freely.
        </Lead>
        <P>
          These guidelines apply to everyone on Mockoraa — candidates, experts,
          applicants and anyone who contacts our team. They are part of our{" "}
          <DocLink href="/legal/terms">Terms &amp; Conditions</DocLink>. Breaking
          them can lead to a warning, removal of content, suspension or a
          permanent ban.
        </P>
      </>
    ),
  },
  {
    id: "principles",
    title: "The standard we hold each other to",
    content: (
      <>
        <UL>
          <LI>
            <Strong>Respect the person.</Strong> Critique the answer, not the
            human. No belittling, mocking or personal attacks.
          </LI>
          <LI>
            <Strong>Be honest.</Strong> Represent your experience accurately.
            Give feedback you can stand behind.
          </LI>
          <LI>
            <Strong>Protect privacy.</Strong> What is shared in a session stays in
            the session unless everyone agrees otherwise.
          </LI>
          <LI>
            <Strong>Keep practice real.</Strong> Mock interviews are for growth,
            not for cheating, recruiting or selling.
          </LI>
          <LI>
            <Strong>Speak up.</Strong> If something feels wrong, report it. We
            would rather review a concern that turns out to be a misunderstanding
            than let harm go unchecked.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "candidates",
    title: "What we expect from candidates",
    content: (
      <UL>
        <LI>
          Arrive on time, with a working camera and microphone, and give the
          session your full attention.
        </LI>
        <LI>
          Prepare honestly. Share the role, level and areas you want to practise;
          do not expect an expert to guess.
        </LI>
        <LI>
          Accept feedback professionally. You can disagree, ask questions and
          explain your reasoning — but do not argue, intimidate or retaliate
          through reviews.
        </LI>
        <LI>
          Keep the expert’s identity and any personal or professional information
          they share private.
        </LI>
        <LI>
          Pay through Mockoraa. Do not ask an expert to continue off-platform,
          and do not offer money for a job referral or an unfair advantage.
        </LI>
      </UL>
    ),
  },
  {
    id: "experts",
    title: "What we expect from experts",
    content: (
      <UL>
        <LI>
          Interview as the professional you say you are. Use your real name,
          employer history and areas of expertise, and update them when they
          change.
        </LI>
        <LI>
          Prepare for the candidate’s target role and level. Run a realistic
          interview, not a generic conversation.
        </LI>
        <LI>
          Give specific, actionable feedback — strengths, gaps and next steps —
          within the time promised after the session.
        </LI>
        <LI>
          Never discriminate on the basis of gender, caste, religion, region,
          language, disability, sexual orientation, age or appearance.
        </LI>
        <LI>
          Do not make job promises, ask for off-platform payment, solicit
          business, or use a session to promote your own product.
        </LI>
        <LI>
          Decline a session if you have a conflict of interest, such as being the
          candidate’s current manager or a decision-maker in their hiring
          process.
        </LI>
        <LI>
          Do not disclose confidential information from a current or former
          employer, or use interview questions you are not allowed to share.
        </LI>
      </UL>
    ),
  },
  {
    id: "prohibited",
    title: "What is never allowed",
    content: (
      <>
        <P>
          The following conduct is prohibited on the platform and in any
          communication that begins on it. Some of it may also be a criminal
          offence in India.
        </P>
        <SubHeading>Harm and harassment</SubHeading>
        <UL>
          <LI>
            Threats, intimidation, stalking, doxxing, or sharing someone’s
            address, phone number or workplace without consent.
          </LI>
          <LI>
            Sexual harassment, unwanted sexual comments, requests for sexual
            favours, or sharing sexual content.
          </LI>
          <LI>
            Hate speech or discrimination based on a protected characteristic.
          </LI>
          <LI>
            Encouraging self-harm, violence or any unlawful act.
          </LI>
        </UL>

        <SubHeading>Privacy and recording</SubHeading>
        <UL>
          <LI>
            Recording, screenshotting, transcribing or broadcasting a session
            without the knowledge and consent of the other participant.
          </LI>
          <LI>
            Publishing a session, feedback report or private message without
            permission.
          </LI>
          <LI>
            Collecting other users’ personal data for a purpose they did not
            agree to.
          </LI>
        </UL>

        <SubHeading>Fraud and integrity</SubHeading>
        <UL>
          <LI>
            Impersonation, fake credentials, fake reviews, or multiple accounts to
            evade a ban.
          </LI>
          <LI>
            Asking an expert to attend, answer or sit an interview or assessment
            on your behalf.
          </LI>
          <LI>
            Selling interview questions, leaked assessments, or offering
            “guaranteed” job referrals.
          </LI>
          <LI>
            Payment fraud, chargeback abuse, or moving a booking off-platform to
            avoid fees.
          </LI>
        </UL>

        <SubHeading>Platform abuse</SubHeading>
        <UL>
          <LI>
            Spam, unsolicited advertising, scraping, automated access, or attempts
            to break into another account or our systems.
          </LI>
          <LI>
            Uploading malware or content that disrupts the platform or a session.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "session-etiquette",
    title: "Session etiquette",
    content: (
      <>
        <P>
          A good mock interview feels like a real one, with one important
          difference: it is a learning space. Both participants should agree at
          the start on the format, the time available and whether the expert will
          interrupt to coach or wait until the end.
        </P>
        <UL>
          <LI>
            Join from a quiet, private place. Use headphones where possible and
            check your connection before the session.
          </LI>
          <LI>
            Turn up on time. If you are more than ten minutes late, the expert
            may end the session; the refund policy explains what happens next.
          </LI>
          <LI>
            Only the booked candidate should attend. If a third party needs to
            join, ask first.
          </LI>
          <LI>
            Keep the conversation professional. Romantic or sexual advances,
            personal remarks about appearance, and requests to connect on social
            media are not appropriate.
          </LI>
          <LI>
            End the call if you feel unsafe, then report it to us with as much
            detail as you can.
          </LI>
        </UL>
      </>
    ),
  },
  {
    id: "confidentiality",
    title: "Confidentiality",
    content: (
      <>
        <P>
          Candidates may share details of a current job search, an offer, a
          difficult manager or a visa situation. Experts may share examples from
          their own work. Treat all of it as confidential.
        </P>
        <P>
          Do not repeat what you learn in a session in a review, on social media,
          in a blog post or in another session. Do not use it to contact someone
          outside the platform. If you need to discuss a session with our support
          team, share only what is needed to resolve the issue.
        </P>
        <P>
          Mockoraa does not record sessions today. If recording or transcription
          is introduced, it will require the consent of every participant and a
          clear notice before the session starts. See our{" "}
          <DocLink href="/legal/privacy">Privacy Policy</DocLink> for details.
        </P>
      </>
    ),
  },
  {
    id: "reporting",
    title: "Reporting a concern",
    content: (
      <>
        <P>
          If someone breaks these guidelines, report it as soon as you can. Send
          an email to {legalConfig.supportEmail} with the other person’s name, the
          date of the session or message, and what happened. Screenshots and
          booking references help, but do not share more personal information than
          necessary.
        </P>
        <P>
          If you are in immediate danger, contact local emergency services first.
          We are not an emergency service and cannot intervene in a live incident.
        </P>
        <P>
          Reports can be made confidentially. We will not tell the other person
          who reported them unless we need to in order to investigate fairly, or
          the law requires it.
        </P>
      </>
    ),
  },
  {
    id: "enforcement",
    title: "How we respond",
    content: (
      <>
        <P>
          A trained member of our team reviews every report. We look at the
          evidence, the severity, whether there is a pattern, and any response
          from the person reported. Outcomes are proportionate and may include:
        </P>
        <Table
          caption="Possible outcomes of a community guidelines report"
          head={["Outcome", "When it may apply"]}
          rows={[
            [
              "No action",
              "The report does not breach our guidelines, or there is not enough evidence",
            ],
            [
              "Guidance or a warning",
              "A first, lower-level issue such as lateness or an insensitive remark",
            ],
            [
              "Content removal",
              "A review or message that breaches these guidelines",
            ],
            [
              "Temporary suspension",
              "Repeated or moderate misconduct, pending a response",
            ],
            [
              "Permanent ban and refund review",
              "Serious harm, fraud, covert recording, or a pattern of abuse",
            ],
            [
              "Referral to authorities",
              "Conduct that may be criminal, or an immediate risk to safety",
            ],
          ]}
        />
        <P>
          We aim to acknowledge a safety report within 48 hours and to complete
          our review within 15 days, though complex cases can take longer. We will
          tell the reporter the outcome where we can do so without exposing
          personal information. If you are the person affected by a decision, you
          can ask for a review by replying to our email; a different reviewer will
          look at it.
        </P>
        <P>
          We keep records of reports and decisions for three years so that repeat
          behaviour is visible. See our{" "}
          <DocLink href="/legal/privacy">Privacy Policy</DocLink>.
        </P>
      </>
    ),
  },
  {
    id: "experts-extra",
    title: "A note for experts",
    content: (
      <Callout>
        <p>
          Experts hold a position of trust in a session. A candidate may be
          anxious, junior or from a group that has been treated unfairly in
          hiring. Your job is to make the practice demanding and fair, not to
          replicate the worst parts of an interview room. If you cannot run a
          session respectfully, decline it.
        </p>
      </Callout>
    ),
  },
  {
    id: "contact",
    title: "Questions or feedback",
    content: (
      <P>
        These guidelines will evolve with the community. If you think something is
        missing, or a rule is unclear, write to {legalConfig.supportEmail}. For a
        formal complaint or escalation, use our{" "}
        <DocLink href="/legal/grievance">Grievance Redressal</DocLink> policy.
      </P>
    ),
  },
];
