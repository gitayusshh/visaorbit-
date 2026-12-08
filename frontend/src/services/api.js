// const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:5001/api").replace(/\/$/, "");

const BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "https://visaorbit-backend.onrender.com/api"
).trim().replace(/\/+$/, "");

console.log("Backend API URL:", BASE_URL);

export function isAdminUser(user) {
  return user?.role === "admin";
}

// async function apiRequest(endpoint, options = {}) {
//   const token = options.token ?? localStorage.getItem("token");
//   const headers = {
//     ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
//     ...options.headers,
//   };
//   delete options.token;
//   if (token) headers.Authorization = `Bearer ${token}`;

//   let response;
//   try {
//     response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
//   } catch {
//     throw new Error("Cannot connect to VisaConnect API. Check that backend is running on port 5001.");
//   }
//   const data = await response.json().catch(() => ({}));
//   if (!response.ok) throw new Error(data.message || data.error || `Request failed (${response.status})`);
//   return data;
// }



async function apiRequest(endpoint, options = {}) {
  const token = options.token ?? localStorage.getItem("token");

  const headers = {
    ...(options.body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...options.headers,
  };

  delete options.token;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const url = `${BASE_URL}${endpoint}`;

  console.log("API Request:", url);

  let response;

  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch (error) {
    console.error("API Connection Error:", error);

    throw new Error(
      `Cannot connect to VisaConnect API: ${error.message}`
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message ||
      data.error ||
      `Request failed (${response.status})`
    );
  }

  return data;
}


export const registerUser = (user) => apiRequest("/auth/register", {
  method: "POST", body: JSON.stringify(user),
});
export const loginUser = (username, password) => apiRequest("/auth/login", {
  method: "POST", body: JSON.stringify({ username, password }),
});
export const getCurrentUser = () => apiRequest("/auth/me");
export const validateSession = (token) => apiRequest("/auth/me", { token });
export function logoutUser() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
export const getCountries = async () => (await apiRequest("/countries")).countries || [];
export const createApplication = (formData) => apiRequest("/applications", { method: "POST", body: formData });
export const getMyApplications = async () => (await apiRequest("/applications/mine")).applications || [];
export const trackApplications = async (query) => (await apiRequest(`/applications/track?q=${encodeURIComponent(query)}`)).applications || [];
export const createConsultation = (payload) => apiRequest("/consultations", { method: "POST", body: JSON.stringify(payload) });
export const getMyConsultations = async () => (await apiRequest("/consultations/mine")).bookings || [];
export const createContactMessage = (payload) => apiRequest("/contact", { method: "POST", body: JSON.stringify(payload) });
export const getAdminStats = () => apiRequest("/admin/stats");
export const getAdminUsers = async () => (await apiRequest("/admin/users")).users || [];
export const getAdminApplications = async () => (await apiRequest("/admin/applications")).applications || [];
export const updateApplicationStatus = (id, payload) => apiRequest(`/admin/applications/${id}/status`, { method: "PATCH", body: JSON.stringify(payload) });
export const getAdminConsultations = async () => (await apiRequest("/admin/consultations")).bookings || [];
export const updateConsultationStatus = (id, status) => apiRequest(`/admin/consultations/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
export const getAdminMessages = async () => (await apiRequest("/admin/messages")).messages || [];
