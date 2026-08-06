import CryptoJS from 'crypto-js';

const KEY = import.meta.env.VITE_ENC_KEY;

export const encrypt = (value: unknown): string =>
  CryptoJS.AES.encrypt(JSON.stringify(value), KEY).toString();

export const decrypt = <T>(cipher: string): T => {
  const bytes = CryptoJS.AES.decrypt(cipher, KEY);
  return JSON.parse(bytes.toString(CryptoJS.enc.Utf8)) as T;
};
