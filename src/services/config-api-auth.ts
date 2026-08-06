import { createApiClient } from "./create-api-client";
import { authRefreshOptions } from "./auth-refresh-options";

export const apiConfigAuth = createApiClient({
  baseURL: import.meta.env.VITE_URL_AUTH_API,
  timeout: 10000,
  refresh: authRefreshOptions(),
});
