"use client";

import { useEffect, useState } from "react";
import StatsOverview from "../../../components/StatsOverview";
import FilesTable from "../../../components/FilesTable";
import { apiFetch } from "../../../lib/api";

export default function StatsPage() {

  const [stats, setStats] = useState(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {

      const statsRes = await apiFetch("/stats/");

      if (statsRes.ok) {
        const statsData = await statsRes.json();
        setStats(statsData);
      }

      const filesRes = await apiFetch("/files/");

      if (filesRes.ok) {
        const filesData = await filesRes.json();
        setFiles(filesData.files || []);
      }

    } catch (err) {
      console.error("API error:", err);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading statistics...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-10">

      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Storage Analytics
        </h1>
        <p className="text-gray-600">
          Overview of your private cloud storage
        </p>
      </div>

      {stats && <StatsOverview stats={stats} files={files} />}

      <FilesTable files={files} />

    </div>
  );
}