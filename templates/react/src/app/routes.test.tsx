import { cleanup, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, expect, test } from "vitest";
import { routes } from "./routes";

afterEach(cleanup);

function renderAt(path: string): void {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

test("HomePage renders at the root path", () => {
  renderAt("/");
  expect(screen.getByRole("heading", { name: "Home" })).toBeDefined();
});

test("NotFoundPage renders for unknown paths and links home", () => {
  renderAt("/missing");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeDefined();
  expect(screen.getByRole("link", { name: "Back home" }).getAttribute("href")).toBe("/");
});
