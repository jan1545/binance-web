// src/lib/api.js

// Accept either VITE_API_URL or VITE_API_BASE (use whichever you set)
// In .env.production set: VITE_API_URL=https://api.barnice.pro
// In .env.development set: VITE_API_URL=http://localhost:5000
const RAW_BASE =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_API_BASE ||
    "http://localhost:5000";

// Normalize: no trailing slash
export const API_BASE = String(RAW_BASE).replace(/\/+$/, "");

/* ---------------- Token helpers ---------------- */
export function getToken() {
    return localStorage.getItem("auth_token") || "";
}
export function setToken(token) {
    if (token) localStorage.setItem("auth_token", token);
}
export function clearToken() {
    localStorage.removeItem("auth_token");
}

/* --------------- Internal utils --------------- */
function buildUrl(path) {
    // accept '/api/auth/register' OR 'auth/register'
    let p = path.startsWith("/") ? path : `/${path}`;
    if (!/^\/api(\/|$)/.test(p)) p = `/api${p}`;
    return `${API_BASE}${p}`;
}

async function toJsonSafe(res) {
    const text = await res.text();
    try {
        return text ? JSON.parse(text) : null;
    } catch {
        return { error: text || `HTTP ${res.status}` };
    }
}

function authHeader() {
    const t = getToken();
    return t ? { Authorization: `Bearer ${t}` } : {};
}

/* ----------------- HTTP wrappers ---------------- */
export async function apiGet(path) {
    const res = await fetch(buildUrl(path), {
        method: "GET",
        headers: { ...authHeader() },
        credentials: "include",
    });
    const data = await toJsonSafe(res);
    if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
    return data;
}

export async function apiPost(path, body = {}) {
    const res = await fetch(buildUrl(path), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            ...authHeader(),
        },
        credentials: "include",
        body: JSON.stringify(body),
    });
    const data = await toJsonSafe(res);
    if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
    return data;
}

export async function apiPut(path, body = {}) {
    const res = await fetch(buildUrl(path), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            ...authHeader(),
        },
        credentials: "include",
        body: JSON.stringify(body),
    });
    const data = await toJsonSafe(res);
    if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
    return data;
}

export async function apiDelete(path) {
    const res = await fetch(buildUrl(path), {
        method: "DELETE",
        headers: { ...authHeader() },
        credentials: "include",
    });
    const data = await toJsonSafe(res);
    if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`);
    return data;
}

/* ------------- Convenience auth calls ---------- */
// Usage examples:
//   const { user, token } = await register({ username, email, password });
//   const { user, token } = await login({ emailOrUsername, password });

export async function register({ username, email, password }) {
    const out = await apiPost("/auth/register", { username, email, password });
    if (out?.token) setToken(out.token);
    return out;
}

export async function login({ emailOrUsername, password }) {
    const out = await apiPost("/auth/login", { emailOrUsername, password });
    if (out?.token) setToken(out.token);
    return out;
}

export async function health() {
    // hits /api/health on your server
    return apiGet("/health");
}
