import { createApiClient } from "./create-api-client";

export const PORTFOLIO_PORTAL = "PORTFOLIO_MRMH";

export const apiConfigPortfolio = createApiClient({
  baseURL: import.meta.env.VITE_URL_PORTFOLIO_API,
  timeout: 10000,
  staticHeaders: {
    "X-Name-Portal": () => PORTFOLIO_PORTAL,
  },
});
