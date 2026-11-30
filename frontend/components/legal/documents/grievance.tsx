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

export const grievanceSections: LegalSectionData[] = [
  {
    id: "commitment",
    title: "Our commitment",
    content: (
      <>
        <Lead>
          If something goes wrong on Mockoraa, we want to hear about it and fix
          it. This page explains where to send a complaint, who reviews it and how
          long we take.
        </Lead>
        <P>
          We handle complaints fairly and without retaliation. Raising a concern
          will never affect your access to the platform, your bookings or an
          expert’s standing, unless the complaint itself is found to be
          deliberately false or abusive.
        </P>
      </>
    ),
  },
  {
    id: "how-to-complain",
    title: "How to raise a complaint",
    content: (
      <>
        <P>
          Start with {legalConfig.supportEmail}. Most booking, payment, account and
          session issues are resolved there quickly. If your issue is not resolved,
          or it concerns privacy, safety, discrimination or the conduct of an
          expert, send it to our Grievance Officer at{" "}
          {legalConfig.grievanceEmail} and mark the subject line “Grievance”.
        </P>
        <P>Please include:</P>
        <UL>
          <LI>your name and the email address on your Mockoraa account;</LI>
          <LI>
            the booking reference, expert name or page the complaint relates to;
          </LI>
          <LI>what happened, when it happened, and what outcome you want;</LI>
          <LI>
            any supporting evidence, such as screenshots, emails or payment
            references. Please share only what is necessary.
          </LI>
        </UL>
        <P>
          You can complain on behalf of someone else only with their written
          authority, or where you are their parent or legal guardian.
        </P>
      </>
    ),
  },
  {
    id: "officer",
    title: "Grievance Officer",
    content: (
      <>
        <P>
          Our Grievance Officer is responsible for receiving complaints, tracking
          them to closure and reporting on trends. The role is established under
          the Information Technology (Intermediary Guidelines and Digital Media
          Ethics Code) Rules, 2021 and the Consumer Protection (E-Commerce) Rules,
          2020.
        </P>
        <div className="rounded-card border border-border bg-surface p-5">
          <dl className="space-y-3 text-[13.5px]">
            <div className="flex flex-wrap gap-x-3">
              <dt className="min-w-[7.5rem] font-semibold text-foreground">
                Name
              </dt>
              <dd className="text-muted">{legalConfig.grievanceOfficer}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="min-w-[7.5rem] font-semibold text-foreground">
                Email
              </dt>
              <dd className="text-muted">
                <a
                  href={`mailto:${legalConfig.grievanceEmail}`}
                  className="font-medium text-primary-700 underline decoration-primary-300 underline-offset-2 hover:text-primary-600"
                >
                  {legalConfig.grievanceEmail}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="min-w-[7.5rem] font-semibold text-foreground">
                Hours
              </dt>
              <dd className="text-muted">{legalConfig.grievanceHours}</dd>
            </div>
            <div className="flex flex-wrap gap-x-3">
              <dt className="min-w-[7.5rem] font-semibold text-foreground">
                Post
              </dt>
              <dd className="text-muted">
                {legalConfig.entityName}
                <br />
                {legalConfig.registeredAddress}
              </dd>
            </div>
          </dl>
        </div>
        <P>
          For privacy requests — access, correction, erasure, nomination or
          withdrawal of consent — you can also email {legalConfig.privacyEmail}.
          The Grievance Officer oversees those requests.
        </P>
      </>
    ),
  },
  {
    id: "timelines",
    title: "How long we take",
    content: (
      <>
        <P>
          These are the timelines we work to. If a case needs more time — for
          example because we need information from a third party — we will tell you
          why and give you a new date.
        </P>
        <Table
          caption="Acknowledgment and resolution timelines"
          head={["Type of complaint", "Acknowledgment", "Resolution"]}
          rows={[
            [
              "General support or booking issue",
              "2 business days",
              "Aim to resolve within 15 days",
            ],
            [
              "Complaint under the IT Rules, 2021",
              "24 hours",
              "Within 15 days",
            ],
            [
              "Consumer complaint (marketplace service)",
              "48 hours",
              "Within one month",
            ],
            [
              "Safety, harassment or discrimination report",
              "48 hours",
              "Aim to complete review within 15 days",
            ],
            [
              "Privacy rights request (access, correction, erasure, nomination)",
              "7 days",
              "Within 30 days",
            ],
            [
              "Content or intellectual-property notice",
              "48 hours",
              "Review within 15 days",
            ],
          ]}
        />
        <P>
          A complex investigation — for example, one involving several people or a
          legal request — may take longer. We will keep you updated at least every
          ten days until it is closed.
        </P>
      </>
    ),
  },
  {
    id: "process",
    title: "How we handle a complaint",
    content: (
      <UL>
        <LI>
          We record the complaint, give it a reference and acknowledge it by email.
        </LI>
        <LI>
          A trained reviewer examines the booking, messages, session metadata and
          any evidence you provide. Where the complaint concerns another person, we
          give them a fair opportunity to respond.
        </LI>
        <LI>
          We decide on the outcome, tell you what we can, and explain the next
          step. We do not share another person’s confidential information with you.
        </LI>
        <LI>
          We keep a record for three years so that repeat issues are visible and
          decisions are consistent. See our{" "}
          <DocLink href="/legal/privacy">Privacy Policy</DocLink>.
        </LI>
      </UL>
    ),
  },
  {
    id: "escalation",
    title: "If you are not satisfied",
    content: (
      <>
        <SubHeading>Ask for a second review</SubHeading>
        <P>
          Reply to the Grievance Officer’s email within 30 days and ask for an
          escalation. A senior member of the team who was not involved in the first
          decision will review it.
        </P>

        <SubHeading>Data protection complaints</SubHeading>
        <P>
          If your complaint concerns personal data and remains unresolved, you can
          complain to the{" "}
          <Strong>Data Protection Board of India</Strong> under the Digital
          Personal Data Protection Act, 2023. The Board’s complaint process is
          published by the Government of India. Please give us a chance to resolve
          the issue first and keep our final response.
        </P>

        <SubHeading>Consumer complaints</SubHeading>
        <P>
          As a consumer, you can contact the{" "}
          <Strong>National Consumer Helpline</Strong> (1800 11 4000) or file a
          complaint with the appropriate Consumer Commission under the Consumer
          Protection Act, 2019. You can also use the e-Daakhil portal.
        </P>

        <SubHeading>Safety and cyber incidents</SubHeading>
        <P>
          If you are in immediate danger, contact the police or local emergency
          services. For online fraud or a cyber incident, report it at
          cybercrime.gov.in or call 1930. Suspected security vulnerabilities in
          Mockoraa should be sent to {legalConfig.supportEmail}; please do not
          test them on other users.
        </P>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact details",
    content: (
      <>
        <Callout>
          <p>
            The fastest route for most issues is {legalConfig.supportEmail}. Use
            the Grievance Officer for a formal complaint, an unresolved issue, or
            anything involving privacy or safety.
          </p>
        </Callout>
        <P>
          {legalConfig.entityName}
          <br />
          {legalConfig.registeredAddress}
          <br />
          Grievance: {legalConfig.grievanceEmail} · Privacy:{" "}
          {legalConfig.privacyEmail} · Legal notices: {legalConfig.legalEmail}
        </P>
      </>
    ),
  },
];
