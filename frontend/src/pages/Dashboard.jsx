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

  const handleDownload = async (fileId) => {
    const username = user.username;
    try {
      const res = await API.post("/files/download", { fileId, username });
      // backend returns decryptedContent (string, base64?) and fileName
      const { decryptedContent, fileName } = res.data;
      // assuming decryptedContent is base64 (as in backend we used base64), convert to blob and download
      const binary = atob(decryptedContent);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes]);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert(err.response?.data?.message || "Download failed");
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
