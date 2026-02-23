export interface Customer {
  email: string;
  id: string;
  name: string;
  role: "MANAGER" | "ADMIN";
}

export interface CustomerQueryResponse {
  listZellerCustomers: {
    items: Customer[];
  };
}
