// backend/models/File.js
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  owner: { type: String, required: true },      // username atau user id
  description: { type: String, default: "" },
  algorithm: { type: String, default: "AES" },
  encryptedData: { type: String, required: true }, // encrypted base64 string
  storedPath: { type: String },                  // path ke file parsed atau raw
  size: { type: Number, default: 0 },           // ukuran asli (bytes)
  performance: {
    encryptionTime: { type: Number, default: 0 },
    decryptionTime: { type: Number, default: 0 }
  },
  sharedWith: { type: [String], default: [] },   // array username yang boleh akses
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("File", fileSchema);
