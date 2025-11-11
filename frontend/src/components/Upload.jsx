// frontend/src/components/Upload.jsx
import React, { useState } from "react";
import { API } from "../api";

export default function Upload({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [algorithm, setAlgorithm] = useState("AES");
  const [key, setKey] = useState("");
  const [loading, setLoading] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));

  const submit = async (e) => {
    e.preventDefault();
    if (!file || !key) return alert("Select file and enter a key.");

    const form = new FormData();
    form.append("file", file);
    form.append("algorithm", algorithm);
    form.append("description", "Financial report or image");
    form.append("user", user ? user.username : "unknown");
    form.append("key", key);

    try {
      setLoading(true);
      const resp = await API.post("/files/upload", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const data = resp.data;
      alert(`File uploaded, encrypted${data.parsedCount ? ", Rows parsed: " + data.parsedCount : ""}`);

      if (data.parsedId) {
        const parsedUrl = `${API.defaults.baseURL}/files/parsed/html/${data.parsedId}?key=${key}`;
        window.open(parsedUrl, "_blank");
      }

      setFile(null);
      setKey("");
      if (onUploaded) onUploaded();
    } catch (err) {
      console.error("Upload error:", err);
      alert(err?.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-xl mx-auto">
      <h3 className="text-lg font-semibold mb-3">Upload File</h3>
      <form onSubmit={submit} className="space-y-3">
        <input
          type="file"
          accept=".xlsx,.xls,.png,.jpg,.jpeg,.gif"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} className="border rounded p-2 w-full">
          <option value="AES">AES (CBC)</option>
          <option value="DES">DES (CBC)</option>
          <option value="RC4">RC4</option>
        </select>
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Session key"
          className="w-full border rounded p-2"
        />
        <div className="flex gap-3">
          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded" disabled={loading}>
            {loading ? "Uploading..." : "Encrypt, Upload & Parse"}
          </button>
        </div>
      </form>
    </div>
  );
}
