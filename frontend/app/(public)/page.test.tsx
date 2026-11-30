import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { LandingFaq } from "@/components/landing/landing-faq";
import { LandingPage } from "@/components/landing/landing-page";
import type { PublicExpert } from "@/lib/types";

const expert: PublicExpert = {
  id: "expert-1",
  professionalHeadline: "Staff backend engineer and interview coach",
  currentDesignation: "Staff Software Engineer",
  currentCompany: "Example Systems",
  countryCode: "IN",
  timezone: "Asia/Kolkata",
  yearsExperience: 10,
  user: { name: "Aarav Mehta", avatarUrl: null },
  industries: [{ id: "industry-1", name: "Technology", slug: "technology" }],
  specializations: [
    {
      id: "specialization-1",
      name: "Backend Engineering",
      slug: "backend-engineering",
      industryId: "industry-1",
    },
  ],
  interviewTypes: [
    { id: "type-1", name: "Technical", slug: "technical" },
    { id: "type-2", name: "System design", slug: "system-design" },
  ],
  jobRoles: [
    {
      id: "role-1",
      name: "Senior Software Engineer",
      slug: "senior-software-engineer",
      industryId: "industry-1",
    },
  ],
  candidateLevels: [{ id: "level-1", name: "Senior", sortOrder: 4 }],
  languages: ["English", "Hindi"],
};

describe("Landing page", () => {
  it("renders a single top-level heading", () => {
    render(<LandingPage experts={[]} />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /your next interview deserves a real interviewer/i,
      }),
    ).toBeInTheDocument();
  });

  it("links every primary action to an existing route", () => {
    render(<LandingPage experts={[]} />);

    const interviewerLinks = screen.getAllByRole("link", {
      name: /find your interviewer/i,
    });
    expect(interviewerLinks.length).toBeGreaterThan(0);
    interviewerLinks.forEach((link) => {
      expect(link).toHaveAttribute("href", "/experts");
    });

    expect(
      screen.getAllByRole("link", { name: /become an expert/i })[0],
    ).toHaveAttribute("href", "/expert/application");
    expect(
      screen.getAllByRole("link", { name: /explore all experts/i })[0],
    ).toHaveAttribute("href", "/experts");
    expect(
      screen.getByRole("link", { name: /meet the experts/i }),
    ).toHaveAttribute("href", "/experts");
  });

  it("explains how Mockoraa works and maps interview categories to search", () => {
    render(<LandingPage experts={[]} />);

    expect(
      screen.getByRole("heading", {
        name: /three steps\. one real interview\./i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /find your expert/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /prepare for the role you actually want/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /software & technology/i }),
    ).toHaveAttribute("href", "/experts?q=Software");
    expect(
      screen.getByRole("heading", {
        name: /practising alone isn't the same as being interviewed/i,
      }),
    ).toBeInTheDocument();
  });

  it("renders real expert data when profiles are available", () => {
    render(<LandingPage experts={[expert]} />);

    expect(screen.getByText("Aarav Mehta")).toBeInTheDocument();
    expect(
      screen.getByText("Staff Software Engineer at Example Systems"),
    ).toBeInTheDocument();
    expect(screen.getByText("10 years of experience")).toBeInTheDocument();
    expect(screen.getByText("Backend Engineering")).toBeInTheDocument();
    expect(screen.getByText("Technical, System design")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /view profile/i })).toHaveAttribute(
      "href",
      "/experts/expert-1",
    );
  });

  it("shows an honest empty state instead of fabricated experts", () => {
    render(<LandingPage experts={[]} />);

    expect(
      screen.getByRole("heading", {
        name: /profiles appear after they are reviewed/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /browse the marketplace/i }),
    ).toHaveAttribute("href", "/experts");
  });
});

describe("Landing FAQ", () => {
  it("starts with one answer open and toggles answers accessibly", () => {
    render(<LandingFaq />);

    const first = screen.getByRole("button", { name: /what is mockoraa/i });
    const second = screen.getByRole("button", {
      name: /who can book a mock interview/i,
    });

    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(second);

    expect(second).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAttribute("aria-expanded", "false");

    const panel = document.getElementById(
      second.getAttribute("aria-controls")!,
    );
    expect(panel).not.toBeNull();
    expect(
      within(panel!).getByText(/a candidate account is required/i),
    ).toBeInTheDocument();

    fireEvent.click(second);
    expect(second).toHaveAttribute("aria-expanded", "false");
  });
});
