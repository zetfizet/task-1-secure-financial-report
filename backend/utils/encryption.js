import CryptoJS from "crypto-js";

const secretKey = "my-super-secret-key"; // nanti bisa diganti per-user/session

export const encryptData = (data, algorithm) => {
  const start = Date.now();
  let encrypted;

  switch (algorithm) {
    case "AES":
      encrypted = CryptoJS.AES.encrypt(data, secretKey).toString();
      break;
    case "DES":
      encrypted = CryptoJS.DES.encrypt(data, secretKey).toString();
      break;
    case "RC4":
      encrypted = CryptoJS.RC4.encrypt(data, secretKey).toString();
      break;
    default:
      throw new Error("Unsupported algorithm");
  }

  const time = Date.now() - start;
  return { encrypted, time };
};

export const decryptData = (encryptedData, algorithm) => {
  const start = Date.now();
  let decryptedWords;

  switch (algorithm) {
    case "AES":
      decryptedWords = CryptoJS.AES.decrypt(encryptedData, secretKey);
      break;
    case "DES":
      decryptedWords = CryptoJS.DES.decrypt(encryptedData, secretKey);
      break;
    case "RC4":
      decryptedWords = CryptoJS.RC4.decrypt(encryptedData, secretKey);
      break;
    default:
      throw new Error("Unsupported algorithm");
  }

  // convert WordArray -> base64 string -> buffer
  const base64 = CryptoJS.enc.Base64.stringify(decryptedWords);
  const decrypted = Buffer.from(base64, "base64");

  const time = Date.now() - start;
  return { decrypted, time };
};
