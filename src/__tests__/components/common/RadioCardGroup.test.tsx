import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import RadioCardGroup from "../../../components/common/RadioCardGroup";

describe("RadioCardGroup", () => {
  const defaultOptions = [
    { label: "Admin", value: "ADMIN" },
    { label: "Manager", value: "MANAGER" },
    { label: "User", value: "USER" },
  ];

  const defaultProps = {
    options: defaultOptions,
    name: "role",
    selectedValue: "ADMIN",
    onChange: vi.fn(),
  };

  describe("Rendering", () => {
    it("renders all options", () => {
      render(<RadioCardGroup {...defaultProps} />);

      expect(screen.getByText("Admin")).toBeInTheDocument();
      expect(screen.getByText("Manager")).toBeInTheDocument();
      expect(screen.getByText("User")).toBeInTheDocument();
    });

    it("renders correct number of radio buttons", () => {
      render(<RadioCardGroup {...defaultProps} />);

      const radioButtons = screen.getAllByRole("radio");
      expect(radioButtons).toHaveLength(3);
    });

    it("renders with radiogroup role", () => {
      render(<RadioCardGroup {...defaultProps} />);

      expect(screen.getByRole("radiogroup")).toBeInTheDocument();
    });

    it("renders with correct aria-label", () => {
      render(<RadioCardGroup {...defaultProps} />);

      expect(screen.getByRole("radiogroup")).toHaveAttribute(
        "aria-label",
        "role",
      );
    });
  });

  describe("Selection", () => {
    it("selects the option matching selectedValue", () => {
      render(<RadioCardGroup {...defaultProps} selectedValue="MANAGER" />);

      const managerRadio = screen.getByRole("radio", { name: /manager/i });
      expect(managerRadio).toBeChecked();
    });

    it("does not select other options", () => {
      render(<RadioCardGroup {...defaultProps} selectedValue="ADMIN" />);

      const adminRadio = screen.getByRole("radio", { name: /admin/i });
      const managerRadio = screen.getByRole("radio", { name: /manager/i });
      const userRadio = screen.getByRole("radio", { name: /user/i });

      expect(adminRadio).toBeChecked();
      expect(managerRadio).not.toBeChecked();
      expect(userRadio).not.toBeChecked();
    });
  });

  describe("Interaction", () => {
    it("calls onChange with the selected value when an option is clicked", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(<RadioCardGroup {...defaultProps} onChange={handleChange} />);

      await user.click(screen.getByText("Manager"));

      expect(handleChange).toHaveBeenCalledWith("MANAGER");
    });

    it("allows changing selection", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(
        <RadioCardGroup
          {...defaultProps}
          selectedValue="ADMIN"
          onChange={handleChange}
        />,
      );

      await user.click(screen.getByText("User"));

      expect(handleChange).toHaveBeenCalledWith("USER");
    });
  });

  describe("Disabled State", () => {
    it("disables all radio buttons when disabled is true", () => {
      render(<RadioCardGroup {...defaultProps} disabled />);

      const radioButtons = screen.getAllByRole("radio");
      radioButtons.forEach((radio) => {
        expect(radio).toBeDisabled();
      });
    });

    it("does not call onChange when disabled", async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      render(
        <RadioCardGroup {...defaultProps} onChange={handleChange} disabled />,
      );

      await user.click(screen.getByText("Manager"));

      expect(handleChange).not.toHaveBeenCalled();
    });
  });

  describe("Styling", () => {
    it("applies custom className when provided", () => {
      render(<RadioCardGroup {...defaultProps} className="custom-class" />);

      expect(screen.getByRole("radiogroup")).toHaveClass("custom-class");
    });
  });

  describe("Edge Cases", () => {
    it("renders empty when options array is empty", () => {
      render(
        <RadioCardGroup {...defaultProps} options={[]} selectedValue="" />,
      );

      expect(screen.queryAllByRole("radio")).toHaveLength(0);
    });

    it("handles single option", () => {
      render(
        <RadioCardGroup
          {...defaultProps}
          options={[{ label: "Only Option", value: "ONLY" }]}
          selectedValue="ONLY"
        />,
      );

      expect(screen.getByRole("radio")).toBeChecked();
    });
  });
});
