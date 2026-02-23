import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CustomerList from "../../../components/customer/CustomerList";
import { mockAdminCustomers, mockCustomers } from "../../mocks/customerMocks";

describe("CustomerList", () => {
  const defaultProps = {
    title: "Admin Users",
    customers: mockAdminCustomers,
  };

  describe("Rendering", () => {
    it("renders the title", () => {
      render(<CustomerList {...defaultProps} />);

      expect(
        screen.getByRole("heading", { name: "Admin Users" }),
      ).toBeInTheDocument();
    });

    it("renders all customers", () => {
      render(<CustomerList {...defaultProps} />);

      mockAdminCustomers.forEach((customer) => {
        expect(screen.getByText(customer.name)).toBeInTheDocument();
      });
    });

    it("renders customer roles", () => {
      render(<CustomerList {...defaultProps} />);

      // Check that role text appears in the document (multiple times for ADMIN)
      const roleElements = screen.getAllByText("ADMIN");
      expect(roleElements.length).toBe(mockAdminCustomers.length);
    });

    it("renders customer avatars", () => {
      render(<CustomerList {...defaultProps} />);

      mockAdminCustomers.forEach((customer) => {
        const initial = customer.name.charAt(0).toUpperCase();
        expect(screen.getByText(initial)).toBeInTheDocument();
      });
    });
  });

  describe("Loading State", () => {
    it("shows spinner when loading is true", () => {
      render(<CustomerList {...defaultProps} loading />);

      expect(screen.getByRole("status")).toBeInTheDocument();
    });

    it("does not show customers when loading", () => {
      render(<CustomerList {...defaultProps} loading />);

      mockAdminCustomers.forEach((customer) => {
        expect(screen.queryByText(customer.name)).not.toBeInTheDocument();
      });
    });

    it("does not show spinner when loading is false", () => {
      render(<CustomerList {...defaultProps} loading={false} />);

      expect(screen.queryByRole("status")).not.toBeInTheDocument();
    });
  });

  describe("Dividers", () => {
    it("shows top divider when showTopDivider is true", () => {
      render(<CustomerList {...defaultProps} showTopDivider />);

      const dividers = screen.getAllByRole("separator");
      expect(dividers.length).toBeGreaterThanOrEqual(1);
    });

    it("shows bottom divider when showBottomDivider is true", () => {
      render(<CustomerList {...defaultProps} showBottomDivider />);

      const dividers = screen.getAllByRole("separator");
      expect(dividers.length).toBeGreaterThanOrEqual(1);
    });

    it("shows both dividers when both props are true", () => {
      render(
        <CustomerList {...defaultProps} showTopDivider showBottomDivider />,
      );

      const dividers = screen.getAllByRole("separator");
      expect(dividers).toHaveLength(2);
    });

    it("shows no dividers by default", () => {
      render(<CustomerList {...defaultProps} />);

      expect(screen.queryByRole("separator")).not.toBeInTheDocument();
    });
  });

  describe("Interaction", () => {
    it("calls onUserClick with customer when a customer card is clicked", async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(<CustomerList {...defaultProps} onUserClick={handleClick} />);

      await user.click(screen.getByText(mockAdminCustomers[0].name));

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith(mockAdminCustomers[0]);
    });

    it("makes customer cards clickable when onUserClick is provided", () => {
      const handleClick = vi.fn();
      render(<CustomerList {...defaultProps} onUserClick={handleClick} />);

      const buttons = screen.getAllByRole("button");
      expect(buttons).toHaveLength(mockAdminCustomers.length);
    });

    it("does not make customer cards clickable when onUserClick is not provided", () => {
      render(<CustomerList {...defaultProps} />);

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("applies custom className when provided", () => {
      const { container } = render(
        <CustomerList {...defaultProps} className="custom-class" />,
      );

      expect(container.querySelector(".custom-class")).toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("renders title even with no customers", () => {
      render(<CustomerList title="Empty List" customers={[]} />);

      expect(
        screen.getByRole("heading", { name: "Empty List" }),
      ).toBeInTheDocument();
    });

    it("renders title when customers is undefined", () => {
      render(<CustomerList title="No Data" customers={undefined} />);

      expect(
        screen.getByRole("heading", { name: "No Data" }),
      ).toBeInTheDocument();
    });
  });

  describe("Multiple Customers", () => {
    it("renders all customers in the list", () => {
      render(<CustomerList title="All Users" customers={mockCustomers} />);

      mockCustomers.forEach((customer) => {
        expect(screen.getByText(customer.name)).toBeInTheDocument();
      });
    });
  });
});
