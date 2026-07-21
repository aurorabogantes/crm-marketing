const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

async function getJSON(path) {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function fetchCategorias() {
  return getJSON('/api/categorias');
}

export async function fetchUsuarios() {
  return getJSON('/api/usuarios');
}

export async function fetchRoles() {
  return getJSON('/api/roles');
}

export async function fetchProductos() {
  return getJSON('/api/productos');
}

export async function fetchDashboard() {
  return getJSON('/api/dashboard');
}

export async function login(correo, contrasena) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ correo, contrasena }),
  });
  if (!res.ok) {
    const txt = await res.json().catch(() => ({}));
    throw new Error(txt.error || 'Login failed');
  }
  return res.json();
}

export default { fetchCategorias, fetchUsuarios, fetchProductos, fetchDashboard, login };
