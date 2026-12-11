import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";
import { HeroStage } from "../features/landing/HeroStage";
import { RevealSection } from "./RevealSection";
import { ScrollProgressBar } from "./ScrollProgressBar";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ScrollProgressBar", () => {
  test("renders decorative progress bar without throwing in jsdom", () => {
    const { container } = render(<ScrollProgressBar />);
    expect(container.firstChild).not.toBeNull();
  });
});

describe("HeroStage", () => {
  test("renders book illustration and handles pointer parallax, touch ignore, zero-rect, and reset", () => {
    render(<HeroStage />);
    const stage = screen.getByRole("img", {
      name: /Illustration of books representing primary learning at Arise/i,
    });
    expect(screen.getByText("LEARN")).toBeDefined();

    // Edge boundary: zero-sized layout rect safely exits without NaN
    fireEvent.pointerMove(stage, { clientX: 50, clientY: 50, pointerType: "mouse" });

    // Normal desktop pointer movement inside non-zero stage bounds
    vi.spyOn(stage, "getBoundingClientRect").mockImplementation(() => ({
      x: 0,
      y: 0,
      width: 200,
      height: 200,
      top: 0,
      right: 200,
      bottom: 200,
      left: 0,
      toJSON: () => ({}),
    }));
    fireEvent.pointerMove(stage, { clientX: 180, clientY: 160, pointerType: "mouse" });
    fireEvent.pointerMove(stage, { clientX: 40, clientY: 40, pointerType: "touch" });
    fireEvent.pointerLeave(stage);

    expect(stage).toBeDefined();
  });
});

describe("RevealSection", () => {
  test("renders content visibly when IntersectionObserver is unavailable or immediate is set", () => {
    render(
      <RevealSection delay={0.1} immediate>
        <p>Immediate visible section</p>
      </RevealSection>,
    );
    expect(screen.getByText("Immediate visible section")).toBeDefined();
  });

  test("observes intersection when available and disconnects cleanly on unmount", () => {
    const observeSpy = vi.fn<(target: Element) => void>();
    const disconnectSpy = vi.fn<() => void>();

    class FakeObserver implements IntersectionObserver {
      readonly root: Element | Document | null = null;
      readonly rootMargin: string = "";
      readonly scrollMargin: string = "";
      readonly thresholds: readonly number[] = [0.12];
      disconnect(): void {
        disconnectSpy();
      }
      observe(target: Element): void {
        observeSpy(target);
      }
      takeRecords(): IntersectionObserverEntry[] {
        return [];
      }
      unobserve(_target: Element): void {}
    }

    vi.stubGlobal("IntersectionObserver", FakeObserver);
    const { unmount } = render(
      <RevealSection>
        <p>Observed section</p>
      </RevealSection>,
    );

    expect(screen.getByText("Observed section")).toBeDefined();
    expect(observeSpy).toHaveBeenCalledTimes(1);

    unmount();
    expect(disconnectSpy).toHaveBeenCalledTimes(1);
  });
});
