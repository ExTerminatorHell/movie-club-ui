const STORAGE_KEY = "movie_club_api_url";
export const DEFAULT_API_URL = "http://localhost:8000";

export function normalizeUrl(url) {
  let clean = (url || "").trim();
  if (!clean) return DEFAULT_API_URL;
  while (clean.endsWith("/")) {
    clean = clean.slice(0, -1);
  }
  return clean;
}

export function getSavedServerUrl() {
  return normalizeUrl(localStorage.getItem(STORAGE_KEY));
}

export function saveServerUrl(url) {
  const clean = normalizeUrl(url);
  localStorage.setItem(STORAGE_KEY, clean);
  return clean;
}

export async function requestApi(path, options = {}) {
  const baseUrl = getSavedServerUrl();
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || "Ошибка запроса к серверу");
  }
  return data;
}