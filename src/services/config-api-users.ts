import { createApiClient } from "./create-api-client";
import { authRefreshOptions } from "./auth-refresh-options";
import { localSession } from "./config-local-session";

export const apiConfigUsers = createApiClient({
  baseURL: import.meta.env.VITE_URL_USERS_API,
  timeout: 10000,
  refresh: authRefreshOptions(),
  staticHeaders: {
    "x-id-token": () => localSession.getIdToken(),
  },
});
