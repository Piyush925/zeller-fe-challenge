import { useMemo, useState } from "react";
import RadioCardGroup from "../components/common/RadioCardGroup";
import CustomerList from "../components/customer/CustomerList";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { ListZellerCustomers } from "../graphql/queries/customers";
import type { CustomerQueryResponse } from "../types/customerQuery";

interface RoleOption {
  label: string;
  value: string;
}

const ROLE_OPTIONS: RoleOption[] = [
  { label: "Admin", value: "ADMIN" },
  { label: "Manager", value: "MANAGER" },
];

const Customers = () => {
  const [selectedRole, setSelectedRole] = useState("ADMIN");
  const GET_CUSTOMER = gql`
    ${ListZellerCustomers}
  `;
  const { loading, error, data } =
    useQuery<CustomerQueryResponse>(GET_CUSTOMER);

  const filteredCustomers = useMemo(() => {
    return data?.listZellerCustomers?.items.filter(
      (customer) => customer.role === selectedRole,
    );
  }, [data, selectedRole]);

  if (error) {
    return (
      <div className="mx-auto w-lg max-w-lg rounded-xl p-6">
        <div className="flex justify-center items-center py-12">
          <p className="text-red-500">
            Error loading customers: {error.message}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-lg max-w-lg rounded-xl p-6">
      <h2 className="text-left mb-4 text-xl font-semibold text-gray-800">
        User Types
      </h2>

      <RadioCardGroup
        options={ROLE_OPTIONS}
        name="role"
        selectedValue={selectedRole}
        onChange={setSelectedRole}
      />

      <CustomerList
        title={`${ROLE_OPTIONS.find((option) => option.value === selectedRole)?.label} Users`}
        customers={filteredCustomers}
        loading={loading}
        showTopDivider
      />
    </div>
  );
};

export default Customers;
