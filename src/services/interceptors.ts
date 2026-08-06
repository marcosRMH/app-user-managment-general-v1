import { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from "axios";

export interface AuthRefreshOptions {
  refreshEndpoint: string;
  getAccessToken: () => string | null;
  getRefreshToken: () => string | null;
  saveSession: (data: unknown) => void;
  clearSession: () => void;
  extractSessionData: (responseBody: unknown) => unknown;
}

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
  _skipAuthRefresh?: boolean;
}

export const attachAuthRefreshInterceptor = (
  api: AxiosInstance,
  options: AuthRefreshOptions
): void => {
  let isRefreshing = false;
  let failedQueue: Array<{
    resolve: (token: string | null) => void;
    reject: (error: unknown) => void;
  }> = [];

  const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token);
      }
    });
    failedQueue = [];
  };

  api.interceptors.request.use((config) => {
    const token = options.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as RetryableRequest | undefined;

      if (
        error.response?.status === 401 &&
        originalRequest &&
        !originalRequest._retry &&
        !originalRequest._skipAuthRefresh
      ) {
        const refreshToken = options.getRefreshToken();

        if (!refreshToken) {
          options.clearSession();
          return Promise.reject(error);
        }

        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({
              resolve: (token) => {
                if (originalRequest && token) {
                  originalRequest.headers.Authorization = `Bearer ${token}`;
                  resolve(api(originalRequest));
                } else {
                  reject(error);
                }
              },
              reject,
            });
          });
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const { data } = await api.post(
            options.refreshEndpoint,
            { refreshToken },
            { _skipAuthRefresh: true } as RetryableRequest
          );
          options.saveSession(options.extractSessionData(data));

          const newToken = options.getAccessToken();
          processQueue(null, newToken);

          if (newToken) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          return api(originalRequest);
        } catch (refreshError) {
          processQueue(refreshError, null);
          options.clearSession();
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    }
  );
};
