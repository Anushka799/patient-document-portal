const API_BASE = "http://localhost:5000";

export const uploadPDF = async (formData) => {
  try {
    const res = await fetch(`${API_BASE}/upload`, {
      method: "POST",
      body: formData,
    });
    return await res.json();
  } catch (error) {
    console.error("Upload Error:", error);
    throw error;
  }
};

export const fetchDocuments = async () => {
  try {
    const res = await fetch(`${API_BASE}/documents`);
    return await res.json();
  } catch (error) {
    console.error("Fetch Error:", error);
    throw error;
  }
};
