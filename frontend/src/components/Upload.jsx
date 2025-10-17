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
    if (!file || !key) return alert("Select file and enter a key (session key).");

    const form = new FormData();
    form.append("file", file);
    form.append("algorithm", algorithm);
    form.append("description", "Financial report");
    form.append("user", user.username);
    form.append("key", key); // backend currently not using key from frontend encryption flow, but stored if needed

    try {
      setLoading(true);
      await API.post("/files/upload", form, { headers: { "Content-Type": "multipart/form-data" } });
      alert("File uploaded & encrypted!");
      setFile(null);
      setKey("");
      onUploaded();
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 max-w-xl mx-auto">
      <h3 className="text-lg font-semibold mb-3">Upload File</h3>
      <form onSubmit={submit} className="space-y-3">
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <select value={algorithm} onChange={(e) => setAlgorithm(e.target.value)} className="border rounded p-2 w-full">
          <option value="AES">AES (CBC)</option>
          <option value="DES">DES (CBC)</option>
          <option value="RC4">RC4</option>
        </select>
        <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Session key (will be used to encrypt/decrypt)" className="w-full border rounded p-2" />
        <div className="flex gap-3">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded" disabled={loading}>{loading ? "Uploading..." : "Encrypt & Upload"}</button>
        </div>
      </form>
    </div>
  );
}
