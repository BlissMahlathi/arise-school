import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import type { ReactNode } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, expect, test } from "vitest";
import { PageHero } from "../components/PageHero";
import { RevealSection } from "../components/RevealSection";
import { RouteErrorPage } from "../components/RouteErrorPage";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { SiteLayout } from "../components/SiteLayout";
import { AboutPage } from "../features/about/AboutPage";
import { AcademicsPage } from "../features/academics/AcademicsPage";
import { AdmissionChecklist } from "../features/admissions/AdmissionChecklist";
import { AdmissionsPage } from "../features/admissions/AdmissionsPage";
import { AuthPage } from "../features/auth/AuthPage";
import { ContactPage } from "../features/contact/ContactPage";
import { HomePage } from "../features/home/HomePage";
import { LandingPage } from "../features/landing/LandingPage";
import { NotFoundPage } from "../features/not-found/NotFoundPage";
import { routes } from "./routes";

afterEach(cleanup);

function renderAt(path: string): void {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

test("LandingPage renders core school identity, EMIS data, and primary actions at /", () => {
  renderAt("/");
  const main = within(screen.getByRole("main"));
  expect(screen.getByRole("heading", { name: /big dreams start with a bright beginning/i })).toBeDefined();
  expect(main.getAllByText(/Arise Independent English Medium/).length).toBeGreaterThan(0);
  expect(main.getAllByText(/Arise English Medium/).length).toBeGreaterThan(0);
  expect(main.getAllByText(/EMIS 995503206/).length).toBeGreaterThan(0);
  expect(main.getByRole("link", { name: "Admissions & Fees" }).getAttribute("href")).toBe("/admissions");
  expect(main.getByRole("link", { name: "Explore CAPS academics" }).getAttribute("href")).toBe("/academics");
  expect(LandingPage).toBeDefined();
});

test("HomePage renders community stats, Arise Pre-School, and office hours at /home", () => {
  renderAt("/home");
  const main = within(screen.getByRole("main"));
  expect(screen.getByRole("heading", { name: "Welcome to Arise." })).toBeDefined();
  expect(main.getByText(/approximately 239 learners and 10 educators/i)).toBeDefined();
  expect(main.getByText(/Arise Pre-School/)).toBeDefined();
  expect(main.getByText(/Stand No\. 104, Petanenge Village/i)).toBeDefined();
  expect(HomePage).toBeDefined();
});

test("AcademicsPage renders Grades R-7 CAPS phases, EMIS profile, and no-boarding status", () => {
  renderAt("/academics");
  const main = within(screen.getByRole("main"));
  expect(screen.getByRole("heading", { name: /primary learning grounded in caps excellence/i })).toBeDefined();
  expect(main.getByText("Foundation Phase")).toBeDefined();
  expect(main.getByText("Intermediate Phase")).toBeDefined();
  expect(main.getByText("Senior Phase Primary")).toBeDefined();
  expect(main.getByText("995503206")).toBeDefined();
  expect(main.getAllByText(/Mopani West/).length).toBeGreaterThan(0);
  expect(main.getAllByText(/does not offer boarding facilities/i).length).toBeGreaterThan(0);
  expect(main.getByText(/Arise Pre-School in Petanenge/i)).toBeDefined();
  expect(AcademicsPage).toBeDefined();
});

test("AdmissionsPage and AdmissionChecklist render fee policy and track preparation locally", () => {
  renderAt("/admissions");
  const main = within(screen.getByRole("main"));
  expect(screen.getByRole("heading", { name: /clear guidance for joining arise/i })).toBeDefined();
  expect(main.getAllByText(/rather than following public school quintile exemptions/i).length).toBeGreaterThan(0);
  expect(main.getByText(/0 of 5 ready/)).toBeDefined();

  const birthCertBtn = main.getByRole("button", { name: /Certified copy of learner's birth certificate/i });
  const healthCardBtn = main.getByRole("button", { name: /Immunisation \/ Road-to-Health card/i });
  expect(birthCertBtn.getAttribute("aria-pressed")).toBe("false");

  fireEvent.click(birthCertBtn);
  expect(birthCertBtn.getAttribute("aria-pressed")).toBe("true");
  expect(main.getByText(/1 of 5 ready/)).toBeDefined();

  fireEvent.click(healthCardBtn);
  expect(main.getByText(/2 of 5 ready/)).toBeDefined();

  fireEvent.click(main.getByRole("button", { name: /Clear checklist/i }));
  expect(main.getByText(/0 of 5 ready/)).toBeDefined();
  expect(main.getByText(/does not submit an online application or collect personal records/i)).toBeDefined();
  expect(AdmissionsPage).toBeDefined();
  expect(AdmissionChecklist).toBeDefined();
});

test("AboutPage explains DBE registration, community size, and core values", () => {
  renderAt("/about");
  const main = within(screen.getByRole("main"));
  expect(screen.getByRole("heading", { name: /every learner has a story/i })).toBeDefined();
  expect(main.getByText(/995503206/)).toBeDefined();
  expect(main.getAllByText(/roughly 24:1/i).length).toBeGreaterThan(0);
  expect(AboutPage).toBeDefined();
});

test("ContactPage exposes physical address, postal address, hours, phone, and email", () => {
  renderAt("/contact");
  const main = within(screen.getByRole("main"));
  expect(main.getByRole("link", { name: /\+27 79 444 9380/ }).getAttribute("href")).toBe("tel:+27794449380");
  expect(main.getByRole("link", { name: /blissmahlathi37@gmail.com/ }).getAttribute("href")).toBe(
    "mailto:blissmahlathi37@gmail.com",
  );
  expect(main.getByText(/Stand No\. 104, Petanenge Village, Nkowankowa \/ Tzaneen, 0850/)).toBeDefined();
  expect(main.getByText(/P\.O\. Box 2765, Tzaneen, 0850/)).toBeDefined();
  expect(main.getByText(/Monday to Friday, 07:00 – 16:00/)).toBeDefined();
  expect(main.getByText(/Closed on weekends/)).toBeDefined();
  expect(ContactPage).toBeDefined();
});

test("AuthPage renders verified-contact sign-in preview with zero credential inputs", () => {
  renderAt("/auth");
  expect(screen.getByRole("heading", { name: /explore the parents portal preview/i })).toBeDefined();
  expect(
    screen.getByText(/collects zero usernames, emails, phone numbers, OTP codes, or personal learner records/i),
  ).toBeDefined();
  expect(document.querySelectorAll("input")).toHaveLength(0);

  fireEvent.click(screen.getByRole("tab", { name: /Phone OTP/i }));
  expect(screen.getByText(/One-time SMS verification code to your office-verified mobile/i)).toBeDefined();
  expect(screen.getByRole("link", { name: /Open Parents Portal preview/i }).getAttribute("href")).toBe("/portal");
  expect(AuthPage).toBeDefined();
});

test("NotFoundPage renders for unknown paths and links back to root", () => {
  renderAt("/unknown-route");
  expect(screen.getByRole("heading", { name: /looks like this page took a little detour/i })).toBeDefined();
  expect(screen.getByRole("link", { name: /back to the beginning/i }).getAttribute("href")).toBe("/");
  expect(NotFoundPage).toBeDefined();
});

test("SiteLayout, SiteHeader, SiteFooter, PageHero, and RevealSection render semantic landmarks", () => {
  renderAt("/");
  expect(
    within(screen.getByRole("banner"))
      .getByRole("link", { name: /Arise Independent English Medium home/i })
      .getAttribute("href"),
  ).toBe("/");
  expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeDefined();
  expect(screen.getByRole("link", { name: "Skip to content" }).getAttribute("href")).toBe("#main-content");
  expect(screen.getByText(/© .* Arise Independent English Medium/)).toBeDefined();
  expect(SiteLayout).toBeDefined();
  expect(SiteHeader).toBeDefined();
  expect(SiteFooter).toBeDefined();
  expect(PageHero).toBeDefined();
  expect(RevealSection).toBeDefined();
});

test("mobile navigation opens, closes on Escape, and closes on link click", () => {
  renderAt("/");
  const openButton = screen.getByRole("button", { name: "Open navigation" });
  expect(openButton.getAttribute("aria-expanded")).toBe("false");

  fireEvent.click(openButton);
  const closeButton = screen.getByRole("button", { name: "Close navigation" });
  expect(closeButton.getAttribute("aria-expanded")).toBe("true");

  fireEvent.keyDown(screen.getByRole("banner"), { key: "Escape" });
  expect(screen.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded")).toBe("false");

  fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
  fireEvent.click(within(screen.getByRole("navigation")).getByRole("link", { name: "Academics" }));
  expect(screen.getByRole("heading", { name: /primary learning grounded in caps excellence/i })).toBeDefined();
  expect(screen.getByRole("button", { name: "Open navigation" }).getAttribute("aria-expanded")).toBe("false");
});

test("RouteErrorPage handles route failures and is configured on root route", () => {
  expect(routes[0]?.errorElement).toBeDefined();
  function ThrowingPage(): ReactNode {
    throw new Error("Simulated route failure");
  }
  const failingRouter = createMemoryRouter(
    [{ path: "/", element: <ThrowingPage />, errorElement: <RouteErrorPage /> }],
    { initialEntries: ["/"] },
  );
  render(<RouterProvider router={failingRouter} />);
  expect(screen.getByRole("heading", { name: /something interrupted this page/i })).toBeDefined();
  expect(screen.getByRole("link", { name: /back to home/i }).getAttribute("href")).toBe("/home");
});
