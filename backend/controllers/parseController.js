// backend/controllers/parseController.js
import File from "../models/File.js";
import ParsedXlsx from "../models/ParsedXlsx.js";
import XLSX from "xlsx";
import { decryptData } from "../utils/encryption.js";

export const parseXlsx = async (req, res) => {
  try {
    const { fileId } = req.params;

    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    // decrypt
    const { decrypted } = decryptData(file.encryptedData, file.algorithm);

    const buffer = Buffer.from(decrypted, "base64");
    const workbook = XLSX.read(buffer, { type: "buffer" });

    const sheetName = workbook.SheetNames[0];
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: "" });

    const saved = await ParsedXlsx.create({
      file: fileId,
      rows
    });

    res.json({
      message: "parsed ok",
      parsedId: saved._id,
      count: rows.length
    });

  } catch (err) {
    res.status(500).json({ message: "parse2 failed", error: err.message });
  }
};
