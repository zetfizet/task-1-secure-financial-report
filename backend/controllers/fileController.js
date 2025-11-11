// backend/controllers/fileController.js
import fs from "fs";
import path from "path";
import File from "../models/File.js";
import ParsedXlsx from "../models/ParsedXlsx.js";
import { encryptFile, decryptFile } from "../utils/cryptoHelper.js";
import XLSX from "xlsx";

export const uploadFile = async (req, res) => {
  const { algorithm } = req.body;
  const key = req.body.key || process.env.SECRET_KEY || "myencryptionkey";

  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  try {
    // 1️⃣ Encrypt file
    const { encrypted, time: encryptionTime } = encryptFile(req.file.buffer, key, algorithm);

    // 2️⃣ Save metadata
    const newFile = await File.create({
      fileName: req.file.originalname,
      encryptedData: encrypted,
      algorithm,
      size: req.file.size,
      owner: req.user ? req.user._id : req.body.user || "unknown",
      performance: { encryptionTime },
    });

    const parsedDir = path.join("backend", "uploads", "parsed");
    if (!fs.existsSync(parsedDir)) fs.mkdirSync(parsedDir, { recursive: true });
    const parsedFilePath = path.join(parsedDir, `${Date.now()}-${req.file.originalname}`);
    fs.writeFileSync(parsedFilePath, req.file.buffer); // save original buffer for reference
    newFile.storedPath = parsedFilePath;
    await newFile.save();

    let parsedCount = 0;
    let parsedDoc = null;

    // 3️⃣ Only parse XLSX
    const ext = path.extname(req.file.originalname).toLowerCase();
    if (ext === ".xlsx" || ext === ".xls") {
      const { decrypted } = decryptFile(encrypted, algorithm, key);
      const workbook = XLSX.read(decrypted, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const rows = sheetName
        ? XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: null })
        : [];

      // encrypt rows for DB
      const encryptedRows = rows.map((row) => {
        const jsonStr = JSON.stringify(row);
        const { encrypted: rowEncrypted } = encryptFile(Buffer.from(jsonStr), key, algorithm);
        return rowEncrypted;
      });

      parsedDoc = await ParsedXlsx.create({
        file: newFile._id,
        user: req.user ? (req.user.username || req.user._id) : (req.body.user || "unknown"),
        rows: encryptedRows,
      });

      parsedCount = rows.length;
    }

    // 4️⃣ Delete temp uploaded file
    try {
      if (req.file.path && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    } catch (err) {
      console.warn("Could not delete temp file:", err.message);
    }

    return res.status(201).json({
      message: "File uploaded, encrypted and saved!",
      file: newFile,
      parsedId: parsedDoc?._id,
      parsedCount,
      parsedPath: parsedFilePath,
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return res.status(500).json({ message: "Upload failed", error: err.message });
  }
};

/**
 * Preview parsed XLSX
 */
export const previewParsed = async (req, res) => {
  const { parsedId, key } = req.query;
  try {
    const parsed = await ParsedXlsx.findById(parsedId).lean();
    if (!parsed) return res.status(404).send("Parsed result not found");

    const decryptedRows = parsed.rows.map((rowEncrypted) => {
      const { decrypted } = decryptFile(rowEncrypted, "AES", key || process.env.SECRET_KEY);
      return JSON.parse(decrypted.toString());
    });

    let html = "<table border='1' cellpadding='5' cellspacing='0'>";
    if (decryptedRows.length > 0) {
      html += "<tr>";
      Object.keys(decryptedRows[0]).forEach((k) => { html += `<th>${k}</th>`; });
      html += "</tr>";
      decryptedRows.forEach((row) => {
        html += "<tr>";
        Object.values(row).forEach((v) => { html += `<td>${v === null ? "" : v}</td>`; });
        html += "</tr>";
      });
    } else {
      html += "<tr><td>No rows</td></tr>";
    }
    html += "</table>";

    res.setHeader("Content-Type", "text/html");
    res.send(html);
  } catch (err) {
    console.error("previewParsed error:", err);
    res.status(500).send("Server error");
  }
};
