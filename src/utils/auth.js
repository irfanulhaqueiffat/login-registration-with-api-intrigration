// Simple mock auth helpers that persist a token and user to localStorage
const TOKEN_KEY = 'authToken';
const USER_KEY = 'authUser';

export function setToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function setAuthUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getAuthUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export function clearAuth() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return !!getToken();
}

// generate a simple mock token (not secure!)
export function makeMockToken(payload) {
  try {
    return btoa(JSON.stringify({ ...payload, ts: Date.now() }));
  } catch (e) {
    return `${payload.username || 'user'}-${Date.now()}`;
  }
}

export default {
  setToken, getToken, clearToken, setAuthUser, getAuthUser, clearAuth, isAuthenticated, makeMockToken
};
