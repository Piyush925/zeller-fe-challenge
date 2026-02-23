import React from "react";
import CustomerCard from "./CustomerCard";
import Divider from "../common/Divider";
import type { Customer } from "../../types/customerQuery";
import Spinner from "../common/Spinner";

interface CustomerListProps {
  title: string;
  customers?: Customer[];
  showTopDivider?: boolean;
  showBottomDivider?: boolean;
  onUserClick?: (user: Customer) => void;
  className?: string;
  loading?: boolean;
}

const CustomerList: React.FC<CustomerListProps> = ({
  title,
  customers,
  showTopDivider = false,
  showBottomDivider = false,
  onUserClick,
  className = "",
  loading = false,
}) => {
  return (
    <div className={`w-full ${className}`}>
      {showTopDivider && <Divider />}

      <h2 className="text-xl font-bold text-gray-900 pt-4 pb-2 px-2">
        {title}
      </h2>

      <div className="flex flex-col gap-1">
        {loading ? (
          <Spinner />
        ) : (
          customers &&
          customers.map((customer) => (
            <CustomerCard
              key={customer.id}
              name={customer.name}
              role={customer.role}
              onClick={onUserClick ? () => onUserClick(customer) : undefined}
            />
          ))
        )}
      </div>

      {showBottomDivider && <Divider />}
    </div>
  );
};

export default CustomerList;
