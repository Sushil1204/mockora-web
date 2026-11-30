import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { Taxonomy } from "@/lib/types";

import { ExpertApplicationForm } from "./expert-application-form";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

const taxonomy: Taxonomy = {
  industries: [
    {
      id: "industry-1",
      name: "Technology",
      slug: "technology",
      jobRoles: [{ id: "role-1", name: "Engineer", slug: "engineer" }],
      specializations: [
        { id: "specialization-1", name: "Backend", slug: "backend" },
      ],
    },
  ],
  interviewTypes: [{ id: "type-1", name: "Technical", slug: "technical" }],
  experienceLevels: [{ id: "level-1", name: "Mid level", sortOrder: 1 }],
};

describe("ExpertApplicationForm", () => {
  it("uses deterministic field ids for the first blank experience", () => {
    const { container } = render(
      <ExpertApplicationForm application={null} taxonomy={taxonomy} />,
    );

    expect(
      container.querySelector("#company-experience-new-0"),
    ).toBeInTheDocument();
    expect(
      container.querySelector("#designation-experience-new-0"),
    ).toBeInTheDocument();
  });

  it("adds new experience rows with unique ids", () => {
    const { container } = render(
      <ExpertApplicationForm application={null} taxonomy={taxonomy} />,
    );

    fireEvent.click(screen.getByRole("button", { name: /add experience/i }));

    expect(
      container.querySelectorAll('[id^="company-experience-new-"]'),
    ).toHaveLength(2);
    expect(
      container.querySelector("#company-experience-new-1"),
    ).toBeInTheDocument();
  });
});
