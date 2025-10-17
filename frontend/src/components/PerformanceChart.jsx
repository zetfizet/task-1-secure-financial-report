import React, { useEffect, useState } from "react";
import { API } from "../api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function PerformanceChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get("/files/performance");
        // backend returns grouped { AES: [...], DES: [...], RC4: [...] }
        const grouped = res.data;
        const arr = Object.keys(grouped).map(alg => {
          const list = grouped[alg];
          const avgEnc = list.reduce((s, i) => s + (i.encryptionTime || 0), 0) / list.length;
          const avgDec = list.reduce((s, i) => s + (i.decryptionTime || 0), 0) / list.length;
          const avgSize = list.reduce((s, i) => s + (i.size || 0), 0) / list.length;
          return { algorithm: alg, encryptionTime: Number(avgEnc.toFixed(2)), decryptionTime: Number(avgDec.toFixed(2)), sizeKB: Number((avgSize/1024).toFixed(2)) };
        });
        setData(arr);
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  if (!data.length) return <p className="text-center text-gray-500">No performance data yet.</p>;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="font-semibold mb-4">Performance comparison (avg)</h3>
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <BarChart data={data}>
            <XAxis dataKey="algorithm" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="encryptionTime" fill="#4F46E5" name="Encrypt (ms)" />
            <Bar dataKey="decryptionTime" fill="#10B981" name="Decrypt (ms)" />
            <Bar dataKey="sizeKB" fill="#F59E0B" name="Size (KB)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
