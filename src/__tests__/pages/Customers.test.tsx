import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Customers from "../../pages/Customers";
import {
  createTestWrapper,
  createErrorMockCustomerQuery,
  createLoadingMockCustomerQuery,
} from "../mocks/apolloMocks";
import {
  mockAdminCustomers,
  mockManagerCustomers,
} from "../mocks/customerMocks";

describe("Customers Page", () => {
  describe("Rendering", () => {
    it("renders the user types heading", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      expect(
        screen.getByRole("heading", { name: "User Types" }),
      ).toBeInTheDocument();
    });

    it("renders the radio card group with options", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      expect(screen.getByText("Admin")).toBeInTheDocument();
      expect(screen.getByText("Manager")).toBeInTheDocument();
    });

    it("renders the customer list section", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "Admin Users" }),
        ).toBeInTheDocument();
      });
    });
  });

  describe("Default State", () => {
    it("selects Admin by default", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      const adminRadio = screen.getByRole("radio", { name: /admin/i });
      expect(adminRadio).toBeChecked();
    });

    it("shows Admin Users list by default", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "Admin Users" }),
        ).toBeInTheDocument();
      });
    });

    it("displays admin customers by default", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      await waitFor(() => {
        mockAdminCustomers.forEach((customer) => {
          expect(screen.getByText(customer.name)).toBeInTheDocument();
        });
      });
    });
  });

  describe("Filtering", () => {
    it("filters to show only admin customers when Admin is selected", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      await waitFor(() => {
        mockAdminCustomers.forEach((customer) => {
          expect(screen.getByText(customer.name)).toBeInTheDocument();
        });
      });

      // Manager customers should not be visible
      mockManagerCustomers.forEach((customer) => {
        expect(screen.queryByText(customer.name)).not.toBeInTheDocument();
      });
    });

    it("filters to show only manager customers when Manager is selected", async () => {
      const user = userEvent.setup();
      render(<Customers />, { wrapper: createTestWrapper() });

      // Wait for data to load
      await waitFor(() => {
        expect(screen.queryByRole("status")).not.toBeInTheDocument();
      });

      // Click on Manager
      await user.click(screen.getByText("Manager"));

      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "Manager Users" }),
        ).toBeInTheDocument();
      });

      // Manager customers should be visible
      mockManagerCustomers.forEach((customer) => {
        expect(screen.getByText(customer.name)).toBeInTheDocument();
      });

      // Admin customers should not be visible
      mockAdminCustomers.forEach((customer) => {
        expect(screen.queryByText(customer.name)).not.toBeInTheDocument();
      });
    });

    it("updates the list title when role changes", async () => {
      const user = userEvent.setup();
      render(<Customers />, { wrapper: createTestWrapper() });

      // Wait for initial load
      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "Admin Users" }),
        ).toBeInTheDocument();
      });

      // Change to Manager
      await user.click(screen.getByText("Manager"));

      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "Manager Users" }),
        ).toBeInTheDocument();
      });
    });
  });

  describe("Loading State", () => {
    it("shows loading spinner while data is being fetched", async () => {
      render(<Customers />, {
        wrapper: createTestWrapper([createLoadingMockCustomerQuery()]),
      });

      expect(screen.getByRole("status")).toBeInTheDocument();
    });
  });

  describe("Error State", () => {
    it("displays error message when query fails", async () => {
      render(<Customers />, {
        wrapper: createTestWrapper([
          createErrorMockCustomerQuery("Network error"),
        ]),
      });

      await waitFor(() => {
        expect(
          screen.getByText(/error loading customers/i),
        ).toBeInTheDocument();
      });
    });

    it("displays the specific error message", async () => {
      render(<Customers />, {
        wrapper: createTestWrapper([
          createErrorMockCustomerQuery("Custom error message"),
        ]),
      });

      await waitFor(() => {
        expect(screen.getByText(/custom error message/i)).toBeInTheDocument();
      });
    });
  });

  describe("Radio Selection", () => {
    it("updates selected radio when clicked", async () => {
      const user = userEvent.setup();
      render(<Customers />, { wrapper: createTestWrapper() });

      const adminRadio = screen.getByRole("radio", { name: /admin/i });
      const managerRadio = screen.getByRole("radio", { name: /manager/i });

      // Initially Admin is selected
      expect(adminRadio).toBeChecked();
      expect(managerRadio).not.toBeChecked();

      // Click Manager
      await user.click(screen.getByText("Manager"));

      // Now Manager should be selected
      expect(managerRadio).toBeChecked();
      expect(adminRadio).not.toBeChecked();
    });

    it("can switch back to Admin after selecting Manager", async () => {
      const user = userEvent.setup();
      render(<Customers />, { wrapper: createTestWrapper() });

      // Switch to Manager
      await user.click(screen.getByText("Manager"));

      // Switch back to Admin
      await user.click(screen.getByText("Admin"));

      expect(screen.getByRole("radio", { name: /admin/i })).toBeChecked();

      await waitFor(() => {
        expect(
          screen.getByRole("heading", { name: "Admin Users" }),
        ).toBeInTheDocument();
      });
    });
  });

  describe("Layout", () => {
    it("shows divider between radio group and customer list", async () => {
      render(<Customers />, { wrapper: createTestWrapper() });

      await waitFor(() => {
        expect(screen.getByRole("separator")).toBeInTheDocument();
      });
    });
  });
});
