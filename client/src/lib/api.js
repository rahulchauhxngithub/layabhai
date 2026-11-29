// One small helper for every call to our server.
// Why: if we later change the address or add login tokens, we change it here only.
const BASE = import.meta.env.VITE_API_URL || '';

export async function api(path, options = {}) {
  const { headers, ...rest } = options;

  const res = await fetch(`${BASE}/api${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...headers },
    ...rest,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // reply had no JSON body
  }

  if (!res.ok) {
    const error = new Error(data?.message || `Request failed (${res.status})`);
    error.status = res.status;
    error.details = data?.details;
    throw error;
  }

  return data;
}
