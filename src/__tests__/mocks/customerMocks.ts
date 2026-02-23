import type {
  Customer,
  CustomerQueryResponse,
} from "../../types/customerQuery";

export const mockAdminCustomer: Customer = {
  id: "1",
  name: "John Doe",
  email: "john.doe@example.com",
  role: "ADMIN",
};

export const mockManagerCustomer: Customer = {
  id: "2",
  name: "Jane Smith",
  email: "jane.smith@example.com",
  role: "MANAGER",
};

export const mockCustomers: Customer[] = [
  mockAdminCustomer,
  mockManagerCustomer,
  {
    id: "3",
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    role: "ADMIN",
  },
  {
    id: "4",
    name: "Bob Williams",
    email: "bob.williams@example.com",
    role: "MANAGER",
  },
];

export const mockAdminCustomers: Customer[] = mockCustomers.filter(
  (c) => c.role === "ADMIN",
);

export const mockManagerCustomers: Customer[] = mockCustomers.filter(
  (c) => c.role === "MANAGER",
);

export const mockCustomerQueryResponse: CustomerQueryResponse = {
  listZellerCustomers: {
    items: mockCustomers,
  },
};
