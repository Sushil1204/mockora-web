import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { PublicExpert } from "@/lib/types";

import { ExpertCard } from "./expert-card";

const expert: PublicExpert = {
  id: "expert-1",
  professionalHeadline: "Staff engineer who has hired across fintech",
  currentDesignation: "Staff Engineer",
  currentCompany: "Ledgerly",
  countryCode: "IN",
  timezone: "Asia/Kolkata",
  yearsExperience: 9,
  user: { name: "Aarav Mehta", avatarUrl: null },
  industries: [{ id: "industry-1", name: "Fintech", slug: "fintech" }],
  specializations: [
    {
      id: "spec-1",
      name: "Payments",
      slug: "payments",
      industryId: "industry-1",
    },
  ],
  interviewTypes: [
    { id: "type-1", name: "System design", slug: "system-design" },
  ],
  jobRoles: [
    {
      id: "role-1",
      name: "Backend engineer",
      slug: "backend-engineer",
      industryId: "industry-1",
    },
  ],
  candidateLevels: [
    { id: "level-1", name: "Mid-level", sortOrder: 1 },
    { id: "level-2", name: "Senior", sortOrder: 2 },
    { id: "level-3", name: "Staff", sortOrder: 3 },
    { id: "level-4", name: "Principal", sortOrder: 4 },
  ],
  languages: ["English", "Hindi"],
};

describe("ExpertCard", () => {
  it("links the name and call to action to the expert profile", () => {
    render(<ExpertCard expert={expert} />);

    expect(screen.getByRole("link", { name: "Aarav Mehta" })).toHaveAttribute(
      "href",
      "/experts/expert-1",
    );
    expect(
      screen.getByRole("link", { name: /view profile & availability/i }),
    ).toHaveAttribute("href", "/experts/expert-1");
  });

  it("shows the details candidates need to evaluate the expert", () => {
    render(<ExpertCard expert={expert} />);

    expect(screen.getByText("Verified")).toBeInTheDocument();
    expect(screen.getByText("Staff Engineer at Ledgerly")).toBeInTheDocument();
    expect(screen.getByText("9 years")).toBeInTheDocument();
    expect(screen.getByText("English, Hindi")).toBeInTheDocument();
    expect(screen.getByText("System design")).toBeInTheDocument();
    expect(screen.getByText("Fintech")).toBeInTheDocument();
    expect(
      screen.getByText(/Mid-level, Senior, Staff \+1 more/),
    ).toBeInTheDocument();
  });
});
