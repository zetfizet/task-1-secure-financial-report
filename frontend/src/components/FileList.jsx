import React from "react";

export default function FileList({ files = [], onDownload, onShare }) {
  if (!files.length) return <p className="text-center text-gray-500">No files available.</p>;

  return (
    <div className="bg-white rounded-lg shadow p-4 mt-4">
      <h3 className="font-semibold mb-3">Files</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Filename</th>
              <th className="p-2 border">Owner</th>
              <th className="p-2 border">Algo</th>
              <th className="p-2 border">Size (bytes)</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.map(f => (
              <tr key={f._id} className="hover:bg-gray-50">
                <td className="p-2 border">{f.fileName}</td>
                <td className="p-2 border">{f.owner}</td>
                <td className="p-2 border">{f.algorithm}</td>
                <td className="p-2 border">{f.size}</td>
                <td className="p-2 border">
                  <div className="flex gap-2">
                    <button
                    onClick={() => onDownload(f._id, f.fileName)}
                    className="bg-green-600 text-white px-2 py-1 rounded">
                    Download
                  </button>

                    <button onClick={() => onShare(f._id)} className="bg-purple-600 text-white px-2 py-1 rounded">Share</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
