// backend/routes/files.js
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { uploadFile } from "../controllers/fileController.js";
import File from "../models/File.js";
import ParsedXlsx from "../models/ParsedXlsx.js";
import XLSX from "xlsx";

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // pakai memoryStorage biar buffer langsung

// === UPLOAD FILE ===
router.post("/upload", upload.single("file"), uploadFile); // langsung panggil controller

// === GET ALL FILES BY USER ===
router.get("/all/:username", async (req, res) => {
  const { username } = req.params;
  const files = await File.find({
    $or: [{ owner: username }, { sharedWith: username }],
  });
  res.json(files);
});

// === SHARE FILE ===
router.post("/share", async (req, res) => {
  try {
    const { fileId, recipient } = req.body;
    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    if (!file.sharedWith.includes(recipient)) file.sharedWith.push(recipient);
    await file.save();

    res.json({ message: "File shared successfully!" });
  } catch (err) {
    console.error("Share error:", err);
    res.status(500).json({ message: "Share failed", error: err.message });
  }
});

// === DOWNLOAD + DECRYPT FILE ===
router.post("/download", async (req, res) => {
  try {
    const { fileId, username } = req.body;
    const file = await File.findById(fileId);
    if (!file) return res.status(404).json({ message: "File not found" });

    if (file.owner !== username && !file.sharedWith.includes(username))
      return res.status(403).json({ message: "Access denied" });

    const { decrypted } = await import("../utils/cryptoHelper.js")
      .then(mod => mod.decryptFile(file.encryptedData, file.algorithm, process.env.SECRET_KEY));

    const buffer = Buffer.from(decrypted);
    res.set({
      "Content-Disposition": `attachment; filename="${file.fileName}"`,
      "Content-Type": "application/octet-stream",
    });
    res.send(buffer);
  } catch (err) {
    console.error("Download error:", err);
    res.status(500).json({ message: "Download failed", error: err.message });
  }
});

// === GET PERFORMANCE ===
router.get("/performance", async (req, res) => {
  const files = await File.find({});
  const grouped = {};
  files.forEach((f) => {
    if (!grouped[f.algorithm]) grouped[f.algorithm] = [];
    grouped[f.algorithm].push({
      encryptionTime: f.performance?.encryptionTime || 0,
      decryptionTime: f.performance?.decryptionTime || 0,
      size: f.size,
    });
  });
  res.json(grouped);
});

// === PARSE XLSX (existing parsed) ===
router.get("/parsed/html/:parsedId", async (req, res) => {
  try {
    const { parsedId } = req.params;
    const parsed = await ParsedXlsx.findById(parsedId).lean();
    if (!parsed) return res.status(404).send("Parsed result not found");

    const rows = parsed.rows || [];
    let html = `<!doctype html><html><head><meta charset="utf-8"><title>Parsed XLSX Preview</title>
      <style>table{border-collapse:collapse} th,td{border:1px solid #999;padding:6px}</style>
    </head><body>`;
    html += `<h2>Parsed result for file: ${parsed.file}</h2>`;
    html += "<table><thead>";

    if (rows.length > 0) {
      html += "<tr>";
      Object.keys(rows[0]).forEach((k) => { html += `<th>${k}</th>`; });
      html += "</tr></thead><tbody>";

      rows.forEach((r) => {
        html += "<tr>";
        Object.values(r).forEach((v) => { html += `<td>${v === null || v === undefined ? "" : String(v)}</td>`; });
        html += "</tr>";
      });

      html += "</tbody></table>";
    } else {
      html += "</thead></table><p>No rows parsed.</p>";
    }

    html += "</body></html>";
    res.setHeader("Content-Type", "text/html");
    res.send(html);
  } catch (err) {
    console.error("parsed/html error:", err);
    res.status(500).send("Server error");
  }
});

export default router;
