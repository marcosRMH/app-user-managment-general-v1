import CryptoJS from 'crypto-js';

const KEY = import.meta.env.VITE_ENC_KEY;

export const encrypt = (value: unknown): string =>
  CryptoJS.AES.encrypt(JSON.stringify(value), KEY).toString();

export const decrypt = <T>(cipher: string): T | null => {
  try {
    const bytes = CryptoJS.AES.decrypt(cipher, KEY);
    const text = bytes.toString(CryptoJS.enc.Utf8);
    if (!text) return null;
    return JSON.parse(text) as T;
  } catch {
    // Clave cambiada o dato corrupto: tratar como sin sesión.
    return null;
  }
};
