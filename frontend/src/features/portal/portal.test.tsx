import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, test } from "vitest";
import { routes } from "../../app/routes";
import { AcademicReportPanel } from "./AcademicReportPanel";
import { FeeStatementPanel } from "./FeeStatementPanel";
import { PortalBanner } from "./PortalBanner";
import { PortalPage } from "./PortalPage";

afterEach(cleanup);

function renderPortal(): void {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: ["/portal"] })} />);
}

describe("Parents Portal preview route and panels", () => {
  test("PortalPage and PortalBanner display sample disclaimer, fees, and CAPS reports at /portal", () => {
    renderPortal();
    const notice = screen.getByRole("region", { name: /Preview environment notice/i });
    expect(within(notice).getByText(/Sample Preview Data Only/i)).toBeDefined();

    const main = within(screen.getByRole("main"));
    expect(main.getByRole("heading", { name: /family records & learner progress/i })).toBeDefined();
    expect(main.getByText("R 5 450.00")).toBeDefined();
    expect(main.getByText("R 4 250.00")).toBeDefined();
    expect(main.getByText("R 1 200.00")).toBeDefined();
    expect(main.getByText("96% attendance")).toBeDefined();

    const robotsMeta = document.querySelector('meta[name="robots"]');
    expect(robotsMeta?.getAttribute("content")).toBe("noindex, nofollow");
    expect(PortalPage).toBeDefined();
    expect(PortalBanner).toBeDefined();
  });

  test("switches sample learners, filters fee ledger items, switches terms, and toggles views", () => {
    renderPortal();
    const main = within(screen.getByRole("main"));

    // Switch to Term 4 (empty/unpublished state)
    fireEvent.click(main.getByRole("button", { name: "Term 4" }));
    expect(main.getByText(/Term 4 report not yet published in this preview/i)).toBeDefined();

    // Switch to Sample Learner 2 (Grade 6 Intermediate Phase) and inspect Term 1
    fireEvent.click(main.getByRole("button", { name: /Sample Learner 2 · Grade 6/i }));
    expect(main.getByText("Intermediate Phase (CAPS)")).toBeDefined();
    fireEvent.click(main.getByRole("button", { name: "Term 1" }));
    expect(main.getByText("Natural Sciences & Technology")).toBeDefined();

    // Filter fees to Registration only
    fireEvent.click(main.getByRole("button", { name: "Registration" }));
    expect(main.getAllByText(/Sample Re-Registration Fee/i).length).toBeGreaterThan(0);

    // Focus single section views
    fireEvent.click(main.getByRole("button", { name: "Fee statement" }));
    expect(main.queryByRole("heading", { name: /term reports & attendance/i })).toBeNull();
    fireEvent.click(main.getByRole("button", { name: "CAPS & attendance" }));
    expect(main.queryByRole("heading", { name: /tuition & registration ledger/i })).toBeNull();
    fireEvent.click(main.getByRole("button", { name: "All sections" }));
    expect(main.getByRole("heading", { name: /tuition & registration ledger/i })).toBeDefined();
  });

  test("FeeStatementPanel and AcademicReportPanel handle empty states cleanly", () => {
    render(<FeeStatementPanel accountReference="EMPTY-REF" entries={[]} />);
    expect(screen.getByText(/No fee entries match this filter/i)).toBeDefined();
    cleanup();

    render(
      <AcademicReportPanel
        phaseLabel="Senior Phase Primary (CAPS)"
        termReports={{ 1: null, 2: null, 3: null, 4: null }}
      />,
    );
    expect(screen.getByText(/Term 1 report not yet published in this preview/i)).toBeDefined();
  });
});
