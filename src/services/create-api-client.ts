import axios, { AxiosInstance } from "axios";
import { AuthRefreshOptions, attachAuthRefreshInterceptor } from "./interceptors";

export interface CreateApiClientOptions {
  baseURL: string;
  timeout?: number;
  refresh?: AuthRefreshOptions;
  staticHeaders?: Record<string, () => string | null>;
}

export const createApiClient = (options: CreateApiClientOptions): AxiosInstance => {
  const api = axios.create({
    baseURL: options.baseURL,
    timeout: options.timeout ?? 10000,
  });

  if (options.staticHeaders) {
    api.interceptors.request.use((config) => {
      Object.entries(options.staticHeaders ?? {}).forEach(([name, getValue]) => {
        const value = getValue();
        if (value) {
          config.headers[name] = value;
        }
      });
      return config;
    });
  }

  if (options.refresh) {
    attachAuthRefreshInterceptor(api, options.refresh);
  }

  return api;
};
