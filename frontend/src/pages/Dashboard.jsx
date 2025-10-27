import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Upload from "../components/Upload";
import FileList from "../components/FileList";
import PerformanceChart from "../components/PerformanceChart";
import { API } from "../api";

export default function Dashboard({ user, onLogout }) {
  const [files, setFiles] = useState([]);

  const fetchFiles = async () => {
    try {
      const res = await API.get(`/files/all/${user.username}`);
      setFiles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleDownload = async (fileId, fileName) => {
    try {
  // Prefer the `user` prop (set at login). Fall back to localStorage 'user' object for safety.
  const username = user?.username || (JSON.parse(localStorage.getItem("user") || "null") || {}).username;
      // Request binary data as arraybuffer to avoid axios transforming it
      const response = await API.post(
        "/files/download",
        { fileId, username },
        { responseType: "arraybuffer" }
      );

      // Create a blob from the returned ArrayBuffer using the server Content-Type
      const contentType = response.headers["content-type"] || "application/octet-stream";
      const blob = new Blob([response.data], { type: contentType });

      // Try to determine filename: prefer provided fileName, otherwise parse Content-Disposition
      let suggestedName = fileName;
      if (!suggestedName) {
        const disposition = response.headers["content-disposition"] || "";
        const fileNameMatch = disposition.match(/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i);
        if (fileNameMatch && fileNameMatch[1]) {
          suggestedName = decodeURIComponent(fileNameMatch[1]);
        } else {
          suggestedName = "downloaded_file";
        }
      }

      // Create object URL and trigger download
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = suggestedName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      // Provide more helpful error messages when possible
      console.error("Download error:", err);
      if (err.response && err.response.data) {
        // Attempt to read error JSON from arraybuffer if server returned one
        try {
          const text = new TextDecoder().decode(err.response.data);
          const json = JSON.parse(text);
          alert(`Download failed: ${json.message || JSON.stringify(json)}`);
        } catch (e) {
          alert("Download failed");
        }
      } else {
        alert("Download failed");
      }
    }
  };

  const handleShareClick = async (fileId) => {
    const recipient = prompt("Enter recipient username to share with:");
    if (!recipient) return;
    try {
      await API.post("/files/share", { fileId, recipient });
      alert("Shared successfully");
      fetchFiles();
    } catch (err) {
      alert("Share failed");
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar user={user} onLogout={onLogout} />
      <div className="container mx-auto p-6 space-y-6">
        <Upload onUploaded={fetchFiles} />
        <FileList files={files} onDownload={handleDownload} onShare={handleShareClick} />
        <PerformanceChart />
      </div>
    </div>
  );
}
