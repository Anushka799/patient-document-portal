export default function FileList({ files, onDownload, onDelete }) {
  if (!files.length) return <p>No documents uploaded yet.</p>;

  return (
    <table className="file-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Size (KB)</th>
          <th>Uploaded</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {files.map((f) => (
          <tr key={f.id}>
            <td>{f.filename}</td>
            <td>{Math.round(f.filesize / 1024)}</td>
            <td>{new Date(f.created_at).toLocaleString()}</td>
            <td>
              <button onClick={() => onDownload(f.id, f.filename)}>
                Download
              </button>
              <button onClick={() => onDelete(f.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
