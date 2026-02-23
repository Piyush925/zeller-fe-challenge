import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Spinner from "../../../components/common/Spinner";

describe("Spinner", () => {
  describe("Rendering", () => {
    it("renders the spinner element", () => {
      render(<Spinner />);

      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("renders with default label in screen reader only text", () => {
      render(<Spinner />);

      expect(screen.getByText("Loading...")).toBeInTheDocument();
      expect(screen.getByText("Loading...")).toHaveClass("sr-only");
    });

    it("shows label when showLabel is true", () => {
      render(<Spinner showLabel />);

      const label = screen.getByText("Loading...");
      expect(label).toBeInTheDocument();
      expect(label).not.toHaveClass("sr-only");
      expect(label).toHaveClass("text-blue-600");
    });

    it("uses custom label when provided", () => {
      render(<Spinner label="Please wait..." showLabel />);

      expect(screen.getByText("Please wait...")).toBeInTheDocument();
    });
  });

  describe("Sizing", () => {
    it("applies default medium size", () => {
      render(<Spinner />);

      const spinner = screen.getByRole("status");
      const spinningCircle = spinner.firstChild as HTMLElement;
      expect(spinningCircle).toHaveClass("h-8", "w-8");
    });

    it("applies correct size classes for each size option", () => {
      const sizes = [
        { size: "xs", classes: ["h-4", "w-4"] },
        { size: "sm", classes: ["h-6", "w-6"] },
        { size: "md", classes: ["h-8", "w-8"] },
        { size: "lg", classes: ["h-12", "w-12"] },
        { size: "xl", classes: ["h-16", "w-16"] },
      ] as const;

      sizes.forEach(({ size, classes }) => {
        const { unmount } = render(<Spinner size={size} />);
        const spinner = screen.getByRole("status");
        const spinningCircle = spinner.firstChild as HTMLElement;
        classes.forEach((cls) => expect(spinningCircle).toHaveClass(cls));
        unmount();
      });
    });
  });

  describe("Styling", () => {
    it("applies custom className when provided", () => {
      render(<Spinner className="mt-4" />);

      const spinner = screen.getByRole("status");
      expect(spinner).toHaveClass("mt-4");
    });

    it("applies animation class to spinning element", () => {
      render(<Spinner />);

      const spinner = screen.getByRole("status");
      const spinningCircle = spinner.firstChild as HTMLElement;
      expect(spinningCircle).toHaveClass("animate-spin");
    });
  });

  describe("Accessibility", () => {
    it("has role status for screen readers", () => {
      render(<Spinner />);

      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("has aria-label with the label text", () => {
      render(<Spinner label="Loading data" />);

      expect(screen.getByRole("status")).toHaveAttribute(
        "aria-label",
        "Loading data",
      );
    });
  });
});
