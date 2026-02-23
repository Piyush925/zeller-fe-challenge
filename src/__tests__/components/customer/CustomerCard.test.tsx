import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CustomerCard from "../../../components/customer/CustomerCard";

describe("CustomerCard", () => {
  const defaultProps = {
    name: "John Doe",
    role: "Admin",
  };

  describe("Rendering", () => {
    it("renders customer name", () => {
      render(<CustomerCard {...defaultProps} />);

      expect(screen.getByText("John Doe")).toBeInTheDocument();
    });

    it("renders customer role", () => {
      render(<CustomerCard {...defaultProps} />);

      expect(screen.getByText("Admin")).toBeInTheDocument();
    });

    it("renders avatar with customer name initial", () => {
      render(<CustomerCard {...defaultProps} />);

      expect(screen.getByText("J")).toBeInTheDocument();
    });

    it("renders avatar with image when imageUrl is provided", () => {
      render(
        <CustomerCard
          {...defaultProps}
          imageUrl="https://example.com/avatar.jpg"
        />,
      );

      expect(screen.getByRole("img", { name: "John Doe" })).toBeInTheDocument();
    });
  });

  describe("Avatar Configuration", () => {
    it("passes correct color to avatar", () => {
      render(<CustomerCard {...defaultProps} avatarColor="green" />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("bg-green-50");
    });

    it("uses default blue color when no avatarColor is specified", () => {
      render(<CustomerCard {...defaultProps} />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("bg-blue-50");
    });

    it("passes correct size to avatar", () => {
      render(<CustomerCard {...defaultProps} avatarSize="sm" />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("h-8", "w-8");
    });

    it("uses default large size when no avatarSize is specified", () => {
      render(<CustomerCard {...defaultProps} />);

      const avatar = screen.getByLabelText("John Doe");
      expect(avatar).toHaveClass("h-12", "w-12");
    });
  });

  describe("Interaction", () => {
    it("calls onClick when clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<CustomerCard {...defaultProps} onClick={handleClick} />);

      await user.click(screen.getByRole("button"));

      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it("does not have button role when onClick is not provided", () => {
      render(<CustomerCard {...defaultProps} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });

    it("has button role when onClick is provided", () => {
      const handleClick = vi.fn();
      render(<CustomerCard {...defaultProps} onClick={handleClick} />);

      expect(screen.getByRole("button")).toBeInTheDocument();
    });

    it("has tabIndex 0 when onClick is provided", () => {
      const handleClick = vi.fn();
      render(<CustomerCard {...defaultProps} onClick={handleClick} />);

      expect(screen.getByRole("button")).toHaveAttribute("tabIndex", "0");
    });

    it("does not have tabIndex when onClick is not provided", () => {
      render(<CustomerCard {...defaultProps} />);

      const card = screen.getByText("John Doe").closest("div");
      expect(card?.parentElement).not.toHaveAttribute("tabIndex");
    });
  });

  describe("Styling", () => {
    it("applies custom className when provided", () => {
      render(<CustomerCard {...defaultProps} className="custom-class" />);

      const card = screen.getByText("John Doe").closest(".custom-class");
      expect(card).toBeInTheDocument();
    });

    it("applies hover styles when onClick is provided", () => {
      const handleClick = vi.fn();
      render(<CustomerCard {...defaultProps} onClick={handleClick} />);

      const card = screen.getByRole("button");
      expect(card).toHaveClass("cursor-pointer", "hover:bg-gray-50");
    });

    it("does not apply hover styles when onClick is not provided", () => {
      render(<CustomerCard {...defaultProps} />);

      const card = screen.getByText("John Doe").closest("div")?.parentElement;
      expect(card).not.toHaveClass("cursor-pointer");
    });
  });

  describe("Text Styling", () => {
    it("renders name with correct styling", () => {
      render(<CustomerCard {...defaultProps} />);

      const name = screen.getByText("John Doe");
      expect(name).toHaveClass("text-base", "font-medium", "text-gray-900");
    });

    it("renders role with correct styling", () => {
      render(<CustomerCard {...defaultProps} />);

      const role = screen.getByText("Admin");
      expect(role).toHaveClass("text-sm", "text-gray-400");
    });
  });
});
