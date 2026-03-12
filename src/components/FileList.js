"use client";

import {
  DocumentIcon,
  ArrowDownTrayIcon
} from "@heroicons/react/24/outline";

export default function FileList({ files }) {

  if (!files || files.length === 0) {
    return (
      <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
        No files uploaded yet
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow divide-y">

      {files.map(file => (

        <div
          key={file.id}
          className="flex items-center justify-between p-4 hover:bg-gray-50 transition"
        >

          <div className="flex items-center gap-3">

            <DocumentIcon className="w-6 h-6 text-gray-600"/>

            <div>
              <p className="font-medium text-gray-900">
                {file.filename}
              </p>

              <p className="text-sm text-gray-500">
                {(file.size/1024).toFixed(1)} KB
              </p>
            </div>

          </div>

          <a
            href={`/api/files/${file.id}`}
            className="flex items-center gap-1 text-sm text-black hover:underline"
          >
            <ArrowDownTrayIcon className="w-4 h-4"/>
            Download
          </a>

        </div>

      ))}

    </div>
  );
}