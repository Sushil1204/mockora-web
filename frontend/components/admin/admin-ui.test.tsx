import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AdminFilterForm, AdminPagination, AdminTabs } from "./admin-ui";

describe("AdminTabs", () => {
  it("marks the active tab and preserves hrefs and counts", () => {
    render(
      <AdminTabs
        label="Candidate status"
        tabs={[
          { label: "All", href: "/admin/candidates", active: false },
          {
            label: "Active",
            href: "/admin/candidates?status=ACTIVE",
            active: true,
            count: 12,
          },
        ]}
      />,
    );

    const active = screen.getByRole("link", { name: /Active/ });
    expect(active).toHaveAttribute("aria-current", "page");
    expect(active).toHaveAttribute("href", "/admin/candidates?status=ACTIVE");
    expect(screen.getByText("12")).toBeInTheDocument();
  });
});

describe("AdminPagination", () => {
  it("builds previous and next links from the current filters", () => {
    render(
      <AdminPagination
        page={2}
        totalPages={4}
        total={61}
        label="candidates"
        buildHref={(page) => `/admin/candidates?status=ACTIVE&page=${page}`}
      />,
    );

    expect(screen.getByText(/Page 2 of 4/)).toBeInTheDocument();
    expect(screen.getByText(/61 candidates/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous" })).toHaveAttribute(
      "href",
      "/admin/candidates?status=ACTIVE&page=1",
    );
    expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute(
      "href",
      "/admin/candidates?status=ACTIVE&page=3",
    );
  });

  it("renders nothing when there is a single page", () => {
    const { container } = render(
      <AdminPagination
        page={1}
        totalPages={1}
        label="candidates"
        buildHref={() => "/admin/candidates"}
      />,
    );

    expect(container).toBeEmptyDOMElement();
  });
});

describe("AdminFilterForm", () => {
  it("keeps hidden query parameters in a native GET form", () => {
    const { container } = render(
      <AdminFilterForm hidden={{ status: "ACTIVE" }}>
        <label htmlFor="q">Search</label>
        <input id="q" name="q" />
      </AdminFilterForm>,
    );

    expect(container.querySelector("form")).toHaveAttribute("method", "get");
    expect(container.querySelector('input[name="status"]')).toHaveValue(
      "ACTIVE",
    );
    expect(screen.getByRole("button", { name: "Search" })).toHaveAttribute(
      "type",
      "submit",
    );
  });
});
