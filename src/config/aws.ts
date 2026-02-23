const awsconfig = {
  aws_appsync_graphqlEndpoint:
    "https://prrwjjssnvhpbcdwbcwx3nm3zm.appsync-api.ap-southeast-2.amazonaws.com/graphql",
  aws_appsync_region: "ap-southeast-2",
  aws_appsync_authenticationType: import.meta.env.VITE_GRAPHQL_API_KEY,
  aws_appsync_apiKey: import.meta.env.VITE_GRAPHQL_API_KEY,
};

export default awsconfig;
