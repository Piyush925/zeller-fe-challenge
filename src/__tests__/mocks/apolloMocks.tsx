import React from "react";
import { ApolloClient, InMemoryCache, gql } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { MockLink } from "@apollo/client/testing";
import { ListZellerCustomers } from "../../graphql/queries/customers";
import type { CustomerQueryResponse } from "../../types/customerQuery";
import { mockCustomerQueryResponse } from "./customerMocks";

type MockedResponseType = MockLink.MockedResponse<CustomerQueryResponse>;

const GET_CUSTOMER = gql`
  ${ListZellerCustomers}
`;

export const createMockCustomerQuery = (
  data: CustomerQueryResponse = mockCustomerQueryResponse,
): MockedResponseType => ({
  request: {
    query: GET_CUSTOMER,
  },
  result: {
    data,
  },
});

export const createErrorMockCustomerQuery = (
  errorMessage: string = "An error occurred",
): MockedResponseType => ({
  request: {
    query: GET_CUSTOMER,
  },
  error: new Error(errorMessage),
});

export const createLoadingMockCustomerQuery = (): MockedResponseType => ({
  request: {
    query: GET_CUSTOMER,
  },
  delay: Infinity, // This will keep the query in loading state
  result: {
    data: mockCustomerQueryResponse,
  },
});

interface TestWrapperProps {
  children: React.ReactNode;
  mocks?: MockedResponseType[];
}

const createMockApolloClient = (mocks: MockedResponseType[] = []) => {
  return new ApolloClient({
    link: new MockLink(mocks),
    cache: new InMemoryCache(),
  });
};

export const TestWrapper: React.FC<TestWrapperProps> = ({
  children,
  mocks = [createMockCustomerQuery()],
}) => {
  const client = createMockApolloClient(mocks);
  return <ApolloProvider client={client}>{children}</ApolloProvider>;
};

export const createTestWrapper = (mocks?: MockedResponseType[]) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <TestWrapper mocks={mocks}>{children}</TestWrapper>
  );
  return Wrapper;
};
