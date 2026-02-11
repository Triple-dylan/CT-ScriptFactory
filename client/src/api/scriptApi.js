const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function generateScripts(params) {
  const response = await fetch(`${API_BASE}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(
      data?.errors?.join(', ') || data?.error || `Request failed (${response.status})`
    );
  }

  return response.json();
}

export function getApiBase() {
  return API_BASE;
}

export async function checkHealth() {
  const response = await fetch(`${API_BASE}/api/health`);
  if (!response.ok) throw new Error('Health check failed');
  return response.json();
}
