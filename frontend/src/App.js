import { useState, useEffect } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);

  const fetchDocs = async () => {
    const res = await fetch("http://localhost:5000/documents");
    const data = await res.json();
    setDocuments(data);
  };

  useEffect(() => { fetchDocs(); }, []);

  const uploadPDF = async () => {
    if (!file) return alert("Choose a PDF");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:5000/documents/upload", {
      method: "POST",
      body: formData,
    });

    if (res.ok) {
      alert("Uploaded successfully");
      fetchDocs();
    } else {
      alert("Failed to upload");
    }
  };

  const deleteFile = async (id) => {
    await fetch(`http://localhost:5000/documents/${id}`, { method: "DELETE" });
    fetchDocs();
  };

  return (
    <div style={{ width: "60%", margin: "50px auto", padding: "20px" }}>
      <h1>Patient Document Portal</h1>

      <input 
        type="file" 
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={uploadPDF}>Upload PDF</button>

      <h2>Uploaded Files</h2>

      {documents.map((doc) => (
        <div key={doc.id} style={{ marginBottom: "10px" }}>
          {doc.filename}
          <a
            href={`http://localhost:5000/documents/${doc.id}`}
            style={{ marginLeft: "20px" }}
          >
            Download
          </a>
          <button
            style={{ marginLeft: "20px" }}
            onClick={() => deleteFile(doc.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
