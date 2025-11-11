// backend/models/ParsedXlsx.js
import mongoose from "mongoose";

const parsedXlsxSchema = new mongoose.Schema({
  file: { type: mongoose.Schema.Types.ObjectId, ref: "File", required: true },
  user: { type: String }, // simpan username (atau user id sesuai kebutuhan)
  rows: { type: Array, default: [] }, // array of parsed row objects
  createdAt: { type: Date, default: Date.now },
});

// nama model: ParsedXlsx -> collection akan jadi parsedxlsxes (mongoose pluralizes)
export default mongoose.model("ParsedXlsx", parsedXlsxSchema);
