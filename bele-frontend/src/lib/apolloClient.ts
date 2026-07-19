import { ApolloClient, gql, HttpLink, InMemoryCache } from "@apollo/client";
import type { UserProfile } from "./profile-types";

export type MeQueryResult = {
  me: UserProfile | null;
};

export type RegisterClientResult = {
  registerClient: {
    ok: boolean;
    errors: string[];
  };
};

export type RegisterClientVariables = {
  email: string;
  password: string;
  fullName: string;
  companyName: string;
};

export const ME_QUERY = gql`
  query Me {
    me {
      id
      email
      fullName
      userType
      emailVerified
    }
  }
`;

export const REGISTER_CLIENT_MUTATION = gql`
  mutation RegisterClient($email: String!, $password: String!, $fullName: String!, $companyName: String!) {
    registerClient(email: $email, password: $password, fullName: $fullName, companyName: $companyName) {
      ok
      errors
    }
  }
`;

export function createApolloClient(accessToken?: string) {
  const graphqlUrl = import.meta.env.VITE_GRAPHQL_URL ?? "http://localhost:8000/graphql/";
  return new ApolloClient({
    link: new HttpLink({
      uri: graphqlUrl,
      headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : undefined,
      fetch,
    }),
    cache: new InMemoryCache(),
  });
}
