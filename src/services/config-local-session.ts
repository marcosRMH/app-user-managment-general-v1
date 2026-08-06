import { loginResponseDto } from '../models/authDto';
import { decrypt, encrypt } from '../utils/crypto';

const SESSION_KEY = 'auth_session';

let cachedSession: loginResponseDto | null | undefined;

export const localSession = {
  saveSession(data: loginResponseDto): void {
    localStorage.setItem(SESSION_KEY, encrypt(data));
    cachedSession = data;
  },

  getSession(): loginResponseDto | null {
    if (cachedSession !== undefined) {
      return cachedSession;
    }

    const raw = localStorage.getItem(SESSION_KEY);
    cachedSession = raw ? decrypt<loginResponseDto>(raw) : null;
    return cachedSession;
  },

  getAccessToken(): string | null {
    return this.getSession()?.accessToken ?? null;
  },

  getRefreshToken(): string | null {
    return this.getSession()?.refreshToken ?? null;
  },

  getIdToken(): string | null {
    return this.getSession()?.idToken ?? null;
  },

  getExpiresIn(): number | null {
    return this.getSession()?.expiresIn ?? null;
  },

  getTokenType(): string | null {
    return this.getSession()?.tokenType ?? null;
  },

  getGroups(): string[] | null {
    return this.getSession()?.groups ?? null;
  },

  clearSession(): void {
    localStorage.removeItem(SESSION_KEY);
    cachedSession = null;
  },
};
