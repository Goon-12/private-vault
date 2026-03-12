import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";

export default function FilesTable({ files }) {

  if (!files || files.length === 0) {
    return (
      <div className="bg-white p-10 rounded-xl shadow text-center text-gray-500">
        No files uploaded yet
      </div>
    );
  }

  return (

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <div className="p-6 border-b">
        <h2 className="text-lg font-semibold">
          Stored Files
        </h2>
      </div>

      <table className="w-full text-left">

        <thead className="bg-gray-50 text-sm text-gray-600">
          <tr>
            <th className="p-4">File Name</th>
            <th className="p-4">Size</th>
            <th className="p-4">Upload Date</th>
            <th className="p-4">File ID</th>
            <th className="p-4">Action</th>
          </tr>
        </thead>

        <tbody>

          {files.map((file) => (

            <tr
              key={file.id}
              className="border-t hover:bg-gray-50"
            >

              <td className="p-4 font-medium">
                {file.filename}
              </td>

              <td className="p-4 text-gray-600">
                {(file.size / 1024).toFixed(1)} KB
              </td>

              <td className="p-4 text-gray-600">
                {new Date(file.uploaded_at).toLocaleString()}
              </td>

              <td className="p-4 text-gray-500">
                {file.id}
              </td>

              <td className="p-4">

                <a
                  href={`/api/files/${file.id}`}
                  className="flex items-center gap-1 text-black hover:underline"
                >
                  <ArrowDownTrayIcon className="w-4 h-4" />
                  Download
                </a>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}