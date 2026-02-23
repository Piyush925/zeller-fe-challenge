import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Avatar from "../../../components/common/Avatar";

describe("Avatar", () => {
  describe("Rendering", () => {
    it("renders the initial of the name when no imageUrl is provided", () => {
      render(<Avatar name="John Doe" />);

      expect(screen.getByText("J")).toBeInTheDocument();
    });

    it("renders an image when imageUrl is provided", () => {
      const imageUrl = "https://example.com/avatar.jpg";
      render(<Avatar name="John Doe" imageUrl={imageUrl} />);

      const image = screen.getByRole("img", { name: "John Doe" });
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", imageUrl);
    });

    it("renders uppercase initial regardless of name case", () => {
      render(<Avatar name="john doe" />);

      expect(screen.getByText("J")).toBeInTheDocument();
    });

    it("handles single character names", () => {
      render(<Avatar name="A" />);

      expect(screen.getByText("A")).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("applies default blue color when no color is specified", () => {
      render(<Avatar name="John Doe" />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("bg-blue-50", "text-blue-600");
    });

    it("applies correct color classes for each color option", () => {
      const colors = [
        { color: "blue", bg: "bg-blue-50", text: "text-blue-600" },
        { color: "green", bg: "bg-green-50", text: "text-green-600" },
        { color: "red", bg: "bg-red-50", text: "text-red-600" },
        { color: "purple", bg: "bg-purple-50", text: "text-purple-600" },
        { color: "orange", bg: "bg-orange-50", text: "text-orange-600" },
        { color: "gray", bg: "bg-gray-100", text: "text-gray-600" },
      ] as const;

      colors.forEach(({ color, bg, text }) => {
        const { unmount } = render(<Avatar name="Test" color={color} />);
        const avatar = screen.getByLabelText("Test");
        expect(avatar).toHaveClass(bg, text);
        unmount();
      });
    });

    it("applies default large size when no size is specified", () => {
      render(<Avatar name="John Doe" />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("h-12", "w-12", "text-lg");
    });

    it("applies correct size classes for each size option", () => {
      const sizes = [
        { size: "sm", classes: ["h-8", "w-8", "text-sm"] },
        { size: "md", classes: ["h-10", "w-10", "text-base"] },
        { size: "lg", classes: ["h-12", "w-12", "text-lg"] },
      ] as const;

      sizes.forEach(({ size, classes }) => {
        const { unmount } = render(<Avatar name="Test" size={size} />);
        const avatar = screen.getByLabelText("Test");
        classes.forEach((cls) => expect(avatar).toHaveClass(cls));
        unmount();
      });
    });

    it("applies custom className when provided", () => {
      render(<Avatar name="John Doe" className="custom-class" />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("custom-class");
    });
  });

  describe("Accessibility", () => {
    it("has aria-label with the name for initial avatar", () => {
      render(<Avatar name="John Doe" />);

      expect(screen.getByLabelText("John Doe")).toBeInTheDocument();
    });

    it("has alt text for image avatar", () => {
      render(
        <Avatar name="John Doe" imageUrl="https://example.com/avatar.jpg" />,
      );

      expect(screen.getByAltText("John Doe")).toBeInTheDocument();
    });
  });
});
