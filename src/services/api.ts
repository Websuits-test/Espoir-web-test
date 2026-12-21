// Single place where the frontend talks to your backend. Set VITE_API_URL in .env to enable.
export const API_URL: string = (import.meta.env.VITE_API_URL as string) || '';
export const isDemo = !API_URL;
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) throw new Error('Backend not connected');
  const res = await fetch(`${API_URL}${path}`, { credentials: 'include', headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) }, ...init });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || `Request failed (${res.status})`);
  return res.json() as Promise<T>;
}
