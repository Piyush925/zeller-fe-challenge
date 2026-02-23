import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RadioCard from "../../../components/common/RadioCard";

describe("RadioCard", () => {
  const defaultProps = {
    label: "Option 1",
    value: "option1",
    name: "test-radio",
  };

  describe("Rendering", () => {
    it("renders the label text", () => {
      render(<RadioCard {...defaultProps} />);

      expect(screen.getByText("Option 1")).toBeInTheDocument();
    });

    it("renders a radio input element", () => {
      render(<RadioCard {...defaultProps} />);

      expect(screen.getByRole("radio")).toBeInTheDocument();
    });

    it("renders with correct name attribute", () => {
      render(<RadioCard {...defaultProps} />);

      expect(screen.getByRole("radio")).toHaveAttribute("name", "test-radio");
    });

    it("renders with correct value attribute", () => {
      render(<RadioCard {...defaultProps} />);

      expect(screen.getByRole("radio")).toHaveAttribute("value", "option1");
    });
  });

  describe("State", () => {
    it("is unchecked by default", () => {
      render(<RadioCard {...defaultProps} />);

      expect(screen.getByRole("radio")).not.toBeChecked();
    });

    it("is checked when checked prop is true", () => {
      render(<RadioCard {...defaultProps} checked />);

      expect(screen.getByRole("radio")).toBeChecked();
    });

    it("is not checked when checked prop is false", () => {
      render(<RadioCard {...defaultProps} checked={false} />);

      expect(screen.getByRole("radio")).not.toBeChecked();
    });

    it("is disabled when disabled prop is true", () => {
      render(<RadioCard {...defaultProps} disabled />);

      expect(screen.getByRole("radio")).toBeDisabled();
    });

    it("is enabled by default", () => {
      render(<RadioCard {...defaultProps} />);

      expect(screen.getByRole("radio")).not.toBeDisabled();
    });
  });

  describe("Interaction", () => {
    it("calls onChange when clicked", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<RadioCard {...defaultProps} onChange={handleChange} />);

      await user.click(screen.getByText("Option 1"));

      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it("does not call onChange when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<RadioCard {...defaultProps} onChange={handleChange} disabled />);

      await user.click(screen.getByText("Option 1"));

      expect(handleChange).not.toHaveBeenCalled();
    });

    it("passes the correct value in onChange event", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<RadioCard {...defaultProps} onChange={handleChange} />);

      await user.click(screen.getByText("Option 1"));

      expect(handleChange).toHaveBeenCalledWith(
        expect.objectContaining({
          target: expect.objectContaining({ value: "option1" }),
        }),
      );
    });
  });

  describe("Styling", () => {
    it("applies checked styling when checked", () => {
      render(<RadioCard {...defaultProps} checked />);

      const label = screen.getByText("Option 1").closest("label");
      expect(label).toHaveClass("bg-blue-50");
    });

    it("applies unchecked styling when not checked", () => {
      render(<RadioCard {...defaultProps} checked={false} />);

      const label = screen.getByText("Option 1").closest("label");
      expect(label).toHaveClass("bg-white");
    });

    it("applies disabled styling when disabled", () => {
      render(<RadioCard {...defaultProps} disabled />);

      const label = screen.getByText("Option 1").closest("label");
      expect(label).toHaveClass("opacity-50", "cursor-not-allowed");
    });
  });
});
