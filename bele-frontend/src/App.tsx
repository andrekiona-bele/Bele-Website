import { useEffect, useState } from "react";
import { ApolloProvider } from "@apollo/client/react";
import { AuthProvider, useAuth } from "react-oidc-context";
import { Provider } from "react-redux";
import { RouterProvider } from "react-router-dom";
import { createApolloClient } from "./lib/apolloClient";
import { getPortalConfig, persistPortal, resolvePortal, type PortalKind } from "./lib/auth/config";
import { router } from "./lib/router";
import { useTokenRefresh } from "./middleware/use-token-refresh";
import { store } from "./redux/store";
import { setPortal } from "./redux/user-slice";

function AppShell() {
  const auth = useAuth();
  const [client, setClient] = useState(() => createApolloClient(auth.user?.access_token));

  useTokenRefresh();

  useEffect(() => {
    setClient(createApolloClient(auth.user?.access_token));
  }, [auth.user?.access_token]);

  return (
    <ApolloProvider client={client}>
      <RouterProvider router={router} />
    </ApolloProvider>
  );
}

export default function App() {
  const [portal] = useState<PortalKind>(() => resolvePortal());

  useEffect(() => {
    persistPortal(portal);
    store.dispatch(setPortal(portal));
  }, [portal]);

  return (
    <Provider store={store}>
      <AuthProvider {...getPortalConfig(portal)}>
        <AppShell />
      </AuthProvider>
    </Provider>
  );
}
