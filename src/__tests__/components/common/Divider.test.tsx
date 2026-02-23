import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Divider from "../../../components/common/Divider";

describe("Divider", () => {
  describe("Rendering", () => {
    it("renders a horizontal rule element", () => {
      render(<Divider />);

      const divider = screen.getByRole("separator");
      expect(divider).toBeInTheDocument();
    });

    it("applies default styling classes", () => {
      render(<Divider />);

      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("h-px", "my-8", "bg-gray-300", "border-0");
    });
  });

  describe("Styling", () => {
    it("applies custom className when provided", () => {
      render(<Divider className="my-custom-class" />);

      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("my-custom-class");
    });

    it("merges custom className with default classes", () => {
      render(<Divider className="my-4" />);

      const divider = screen.getByRole("separator");
      expect(divider).toHaveClass("h-px", "bg-gray-300", "border-0", "my-4");
    });
  });
});
