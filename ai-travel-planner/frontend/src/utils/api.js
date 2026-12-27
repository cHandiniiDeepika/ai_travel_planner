const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');

export async function apiRequest(path, options) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const responseText = await response.text();
  let data;

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(
      `The API returned a non-JSON response (HTTP ${response.status}). Check that VITE_API_BASE_URL points to the backend deployment.`,
    );
  }

  if (!response.ok) {
    throw new Error(data.detail || data.message || `API request failed (HTTP ${response.status}).`);
  }

  return data;
}
