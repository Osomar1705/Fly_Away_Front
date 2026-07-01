const API_BASE_URL = 'http://localhost:8080';
const TOKEN_KEYS = ['jwt_token', 'token'];

export function getAuthToken() {
  for (const key of TOKEN_KEYS) {
    const token = localStorage.getItem(key);
    if (token) return token;
  }
  return null;
}

export function setAuthToken(token: string) {
  localStorage.setItem('jwt_token', token);
  localStorage.setItem('token', token);
}

export function clearAuthToken() {
  TOKEN_KEYS.forEach((key) => localStorage.removeItem(key));
}

export async function apiFetch(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers || {});
  if (!headers.has('Content-Type') && init.body) {
    headers.set('Content-Type', 'application/json');
  }

  const token = getAuthToken();
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  return fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
  });
}

export async function readApiError(response: Response) {
  const payload = await response.json().catch(() => null);
  return (
    payload?.detail ||
    payload?.message ||
    payload?.error ||
    'Ocurrió un error inesperado.'
  );
}
