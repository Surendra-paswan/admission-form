// app/lib/api.ts
const API_URL = "https://localhost:7134/api/Student";

export const submitApplication = async (formData: FormData) => {
  const res = await fetch(`${API_URL}/submit`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Submission failed");
  return res.json();
};

export const getAllApplications = async () => {
  const res = await fetch(API_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

export const updateStatus = async (id: number, status: string) => {
  await fetch(`${API_URL}/${id}/status`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ Status: status }),
  });
};