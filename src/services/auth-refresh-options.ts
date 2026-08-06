import { loginResponseDto } from "../models/authDto";
import { localSession } from "./config-local-session";
import { AuthRefreshOptions } from "./interceptors";

export const authRefreshOptions = (): AuthRefreshOptions => ({
  refreshEndpoint: `${import.meta.env.VITE_URL_AUTH_API}/auth/refresh`,
  getAccessToken: () => localSession.getAccessToken(),
  getRefreshToken: () => localSession.getRefreshToken(),
  saveSession: (data) => localSession.saveSession(data as loginResponseDto),
  clearSession: () => localSession.clearSession(),
  extractSessionData: (responseBody) => (responseBody as { data: unknown }).data,
});
