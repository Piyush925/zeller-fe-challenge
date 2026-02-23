import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";
import awsconfig from "../../config/aws";

const client = new ApolloClient({
  link: new HttpLink({
    uri: awsconfig.aws_appsync_graphqlEndpoint,
    headers: {
      "x-api-key": awsconfig.aws_appsync_authenticationType,
    },
  }),
  cache: new InMemoryCache(),
});

export default client;
