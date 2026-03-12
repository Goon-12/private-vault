"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../../lib/api";
import FileUpload from "../../../components/FileUpload";
import FileList from "../../../components/FileList";
import { ArrowPathIcon } from "@heroicons/react/24/outline";

export default function FilesPage() {

  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadFiles() {
    try {
      const res = await apiFetch("/files/");
      const data = await res.json();

      setFiles(data.files || []);
      setLoading(false);
    } catch {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFiles();
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-8">

      {/* Page Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Your Files
          </h1>

          <p className="text-gray-500 mt-1">
            Upload and manage your private cloud files
          </p>
        </div>


      </div>


      {/* Upload Area */}
      <FileUpload onUpload={loadFiles} />


      {/* Files Section */}
      <div>

        <h2 className="text-lg font-semibold mb-3">
          Stored Files
        </h2>

        {loading ? (
          <div className="bg-white rounded-xl p-6 shadow text-gray-500">
            Loading files...
          </div>
        ) : (
          <FileList files={files} />
        )}

      </div>

    </div>
  );
}