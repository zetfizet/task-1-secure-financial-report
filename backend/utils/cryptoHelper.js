// backend/utils/cryptoHelper.js
import CryptoJS from "crypto-js";

const DEFAULT_KEY = process.env.SECRET_KEY || "myencryptionkey";

/**
 * Encrypt file buffer to base64 string
 */
export const encryptFile = (buffer, key = DEFAULT_KEY, algorithm = "AES") => {
  const start = Date.now();
  const base64 = buffer.toString("base64");
  let encrypted;

  switch ((algorithm || "AES").toUpperCase()) {
    case "AES": encrypted = CryptoJS.AES.encrypt(base64, key).toString(); break;
    case "DES": encrypted = CryptoJS.DES.encrypt(base64, key).toString(); break;
    case "RC4": encrypted = CryptoJS.RC4.encrypt(base64, key).toString(); break;
    default: throw new Error("Unsupported algorithm");
  }

  return { encrypted, time: Date.now() - start };
};

/**
 * Decrypt encrypted string -> return Buffer
 */
export const decryptFile = (encryptedData, algorithm = "AES", key = DEFAULT_KEY) => {
  const start = Date.now();
  let bytes, decryptedBase64;

  switch ((algorithm || "AES").toUpperCase()) {
    case "AES": bytes = CryptoJS.AES.decrypt(encryptedData, key); break;
    case "DES": bytes = CryptoJS.DES.decrypt(encryptedData, key); break;
    case "RC4": bytes = CryptoJS.RC4.decrypt(encryptedData, key); break;
    default: throw new Error("Unsupported algorithm");
  }

  decryptedBase64 = bytes.toString(CryptoJS.enc.Utf8);
  const buffer = Buffer.from(decryptedBase64, "base64");

  return { decrypted: buffer, time: Date.now() - start };
};
