import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { PageShell } from "./PageShell";

afterEach(cleanup);

test("PageShell shows its title and children", () => {
  render(<PageShell title="Title">Body</PageShell>);
  expect(screen.getByRole("heading", { name: "Title" })).toBeDefined();
  expect(screen.getByRole("main").textContent).toContain("Body");
});
