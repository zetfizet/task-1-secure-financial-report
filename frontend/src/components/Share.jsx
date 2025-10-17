import React, { useState } from "react";
import { API } from "../api";

export default function Share({ fileId, onShared }) {
  const [recipient, setRecipient] = useState("");
  const user = JSON.parse(localStorage.getItem("user"));

  const submit = async (e) => {
    e.preventDefault();
    if (!fileId && !recipient) return alert("Provide file ID and recipient username");

    try {
      await API.post("/files/share", { fileId, recipient, user: user.username });
      alert("File shared");
      setRecipient("");
      onShared?.();
    } catch {
      alert("Share failed");
    }
  };

  return (
    <form onSubmit={submit} className="bg-white p-4 rounded shadow max-w-md">
      <h4 className="font-semibold mb-2">Share file (by ID)</h4>
      <input className="w-full border rounded p-2 mb-2" placeholder="File ID" onChange={() => {}} disabled />
      <input className="w-full border rounded p-2 mb-2" placeholder="Recipient username" value={recipient} onChange={(e) => setRecipient(e.target.value)} />
      <button className="bg-green-600 text-white px-3 py-1 rounded">Share</button>
    </form>
  );
}
