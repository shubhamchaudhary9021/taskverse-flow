/**
 * storageService.js
 *
 * Wraps window.localStorage behind an API-shaped interface (get/set/remove/list),
 * all namespaced under a single app key prefix. This is the seam: every context
 * in this app (Theme, User, Tasks, Habits, Gamification, Settings, AI) reads and
 * writes exclusively through this file. If TaskVerse ever grows a real backend,
 * only this file needs to change to make real HTTP calls -- no component or
 * context above it needs to know the difference, as long as the same
 * get/set/remove/subscribe contract is preserved.
 */

const NAMESPACE = 'taskverse';

function namespacedKey(key) {
  return `${NAMESPACE}:${key}`;
}

/**
 * Read a value by key. Returns `fallback` if the key doesn't exist or the
 * stored JSON can't be parsed (e.g. corrupted by manual editing).
 */
function get(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(namespacedKey(key));
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.warn(`storageService.get failed for key "${key}"`, err);
    return fallback;
  }
}

/**
 * Write a value by key. Value is JSON-serialized. Returns true/false for
 * success so callers can surface a toast on failure (e.g. quota exceeded).
 */
function set(key, value) {
  try {
    window.localStorage.setItem(namespacedKey(key), JSON.stringify(value));
    return true;
  } catch (err) {
    console.warn(`storageService.set failed for key "${key}"`, err);
    return false;
  }
}

function remove(key) {
  try {
    window.localStorage.removeItem(namespacedKey(key));
    return true;
  } catch (err) {
    console.warn(`storageService.remove failed for key "${key}"`, err);
    return false;
  }
}

/** List all namespaced keys currently in storage (without the namespace prefix). */
function listKeys() {
  const keys = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const fullKey = window.localStorage.key(i);
    if (fullKey && fullKey.startsWith(`${NAMESPACE}:`)) {
      keys.push(fullKey.slice(NAMESPACE.length + 1));
    }
  }
  return keys;
}

/** Wipe every key belonging to this app (used by Settings > Reset application). */
function clearAll() {
  listKeys().forEach((key) => remove(key));
}

/** Export the full app state as a single JSON-serializable object (Settings > Data export). */
function exportAll() {
  const dump = {};
  listKeys().forEach((key) => {
    dump[key] = get(key);
  });
  return dump;
}

/** Import a full app state object previously produced by exportAll (Settings > Data import). */
function importAll(dump) {
  if (!dump || typeof dump !== 'object') return false;
  Object.entries(dump).forEach(([key, value]) => set(key, value));
  return true;
}

export const storageService = {
  get,
  set,
  remove,
  listKeys,
  clearAll,
  exportAll,
  importAll,
};

/** Storage keys used across the app -- centralized so contexts don't hardcode strings. */
export const STORAGE_KEYS = {
  THEME: 'theme',
  USERS: 'users',
  SESSION: 'session',
  TASKS: 'tasks',
  HABITS: 'habits',
  GAMIFICATION: 'gamification',
  SETTINGS: 'settings',
  AI_CHATS: 'ai_chats',
  REWARDS_HISTORY: 'rewards_history',
};
