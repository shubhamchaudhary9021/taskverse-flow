import { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { generateId } from '../utils/id';

const UserContext = createContext(null);

/**
 * NOT real security -- this is a frontend-only, LocalStorage-backed demo.
 * A tiny deterministic hash so raw passwords are at least not sitting in
 * plaintext in devtools. Swap for real bcrypt/argon2 server-side hashing
 * once there's an actual backend behind storageService.
 */
function hashPassword(password) {
  let hash = 0;
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return `h_${hash}`;
}

function loadUsers() {
  return storageService.get(STORAGE_KEYS.USERS, []);
}

function saveUsers(users) {
  storageService.set(STORAGE_KEYS.USERS, users);
}

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

export function UserProvider({ children }) {
  const [sessionUserId, setSessionUserId] = useState(() =>
    storageService.get(STORAGE_KEYS.SESSION, null)
  );

  const currentUser = useMemo(() => {
    if (!sessionUserId) return null;
    const users = loadUsers();
    return publicUser(users.find((u) => u.id === sessionUserId));
  }, [sessionUserId]);

  const register = useCallback(({ name, email, password }) => {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalizedEmail)) {
      return { success: false, error: 'An account with that email already exists.' };
    }
    const newUser = {
      id: generateId('user'),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash: hashPassword(password),
      avatarColor: ['#7C5CFC', '#22D3EE', '#F5A623', '#34D399'][Math.floor(Math.random() * 4)],
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);
    storageService.set(STORAGE_KEYS.SESSION, newUser.id);
    setSessionUserId(newUser.id);
    return { success: true };
  }, []);

  const login = useCallback(({ email, password }) => {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((u) => u.email === normalizedEmail);
    if (!user || user.passwordHash !== hashPassword(password)) {
      return { success: false, error: 'Incorrect email or password.' };
    }
    storageService.set(STORAGE_KEYS.SESSION, user.id);
    setSessionUserId(user.id);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    storageService.remove(STORAGE_KEYS.SESSION);
    setSessionUserId(null);
  }, []);

  /**
   * Frontend-only "forgot password" -- there's no email server here, so this
   * simulates the flow: it verifies the account exists and lets the user set
   * a new password directly, rather than pretending an email was sent.
   */
  const resetPassword = useCallback(({ email, newPassword }) => {
    const users = loadUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const idx = users.findIndex((u) => u.email === normalizedEmail);
    if (idx === -1) {
      return { success: false, error: 'No account found with that email.' };
    }
    const updated = [...users];
    updated[idx] = { ...updated[idx], passwordHash: hashPassword(newPassword) };
    saveUsers(updated);
    return { success: true };
  }, []);

  const updateProfile = useCallback(
    (patch) => {
      if (!sessionUserId) return { success: false };
      const users = loadUsers();
      const idx = users.findIndex((u) => u.id === sessionUserId);
      if (idx === -1) return { success: false };
      const updated = [...users];
      updated[idx] = { ...updated[idx], ...patch };
      saveUsers(updated);
      setSessionUserId((id) => id); // trigger currentUser recompute
      return { success: true };
    },
    [sessionUserId]
  );

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: Boolean(currentUser),
      register,
      login,
      logout,
      resetPassword,
      updateProfile,
    }),
    [currentUser, register, login, logout, resetPassword, updateProfile]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within a UserProvider');
  return ctx;
}
