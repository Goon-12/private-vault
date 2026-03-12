export default function StatsOverview({ stats, files }) {

  if (!stats) {
    return null;
  }

  const avgFileSize =
    stats.files_count > 0
      ? (stats.total_storage_bytes / stats.files_count / 1024).toFixed(1)
      : 0;

  const latestFile =
    files.length > 0
      ? files.reduce((a, b) =>
          new Date(a.uploaded_at) > new Date(b.uploaded_at) ? a : b
        )
      : null;

  return (
    <div className="grid md:grid-cols-4 gap-6">

      <Card
        title="Total Files"
        value={stats.files_count}
      />

      <Card
        title="Storage Used"
        value={`${stats.total_storage_gb?.toFixed(3) || 0} GB`}
      />

      <Card
        title="Average File Size"
        value={`${avgFileSize} KB`}
      />

      <Card
        title="Latest Upload"
        value={latestFile ? latestFile.filename : "None"}
      />

    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">

      <p className="text-sm text-gray-500">
        {title}
      </p>

      <p className="text-2xl font-semibold mt-2">
        {value}
      </p>

    </div>
  );
}