"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { AuthContextType, User } from "@/types";

// ─── Storage keys ────────────────────────────────────────────────────────────
const USERS_KEY   = "cartify_users";
const SESSION_KEY = "cartify_session";

// ─── Stored user shape (password kept only in localStorage, never in state) ──
interface StoredUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // simple hash — good enough for a client-side demo
}

// Very lightweight hash — not cryptographic, but prevents plain-text storage
function simpleHash(str: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = (h * 0x01000193) >>> 0;
  }
  return h.toString(16);
}

function loadUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]") as StoredUser[];
  } catch { return []; }
}

function saveUsers(users: StoredUser[]): void {
  try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch { /* quota */ }
}

function loadSession(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch { return null; }
}

function saveSession(user: User | null): void {
  try {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  } catch { /* quota */ }
}

// ─── Seed demo users on first load ───────────────────────────────────────────
function seedDemoUsers(): void {
  const existing = loadUsers();
  const demoEmails = ["alex@example.com", "sam@example.com"];
  const missing = demoEmails.filter(
    (e) => !existing.find((u) => u.email === e)
  );
  if (missing.length === 0) return;

  const demos: StoredUser[] = [
    { id: "demo-1", name: "Alex Johnson",  email: "alex@example.com", passwordHash: simpleHash("password123") },
    { id: "demo-2", name: "Sam Rivera",    email: "sam@example.com",  passwordHash: simpleHash("password123") },
  ];
  saveUsers([...existing, ...demos.filter((d) => missing.includes(d.email))]);
}

const GUEST_USER: User = { id: "guest", name: "Guest", email: "" };

// ─── Context ─────────────────────────────────────────────────────────────────
const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser]       = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  // Hydrate session + seed demo users after mount
  useEffect(() => {
    seedDemoUsers();
    const saved = loadSession();
    if (saved) {
      setIsGuest(saved.id === "guest");
      setUser(saved);
    }
  }, []);

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = useCallback(
    async (email: string, password: string): Promise<"ok" | "wrong_password" | "not_found"> => {
      await new Promise((r) => setTimeout(r, 350)); // simulate latency
      const users = loadUsers();
      const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!found) return "not_found";
      if (found.passwordHash !== simpleHash(password)) return "wrong_password";
      const safeUser: User = { id: found.id, name: found.name, email: found.email };
      setIsGuest(false);
      setUser(safeUser);
      saveSession(safeUser);
      return "ok";
    },
    []
  );

  // ── Register ───────────────────────────────────────────────────────────────
  const register = useCallback(
    async (name: string, email: string, password: string): Promise<"ok" | "already_exists"> => {
      await new Promise((r) => setTimeout(r, 350));
      const users = loadUsers();
      if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return "already_exists";
      }
      const newUser: StoredUser = {
        id: `user-${Date.now().toString(36)}`,
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash: simpleHash(password),
      };
      saveUsers([...users, newUser]);
      const safeUser: User = { id: newUser.id, name: newUser.name, email: newUser.email };
      setIsGuest(false);
      setUser(safeUser);
      saveSession(safeUser);
      return "ok";
    },
    []
  );

  // ── Guest ──────────────────────────────────────────────────────────────────
  const loginAsGuest = useCallback(() => {
    setIsGuest(true);
    setUser(GUEST_USER);
    saveSession(GUEST_USER);
  }, []);

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    setUser(null);
    setIsGuest(false);
    saveSession(null);
  }, []);

  const value = useMemo<AuthContextType>(
    () => ({ user, isGuest, login, register, loginAsGuest, logout, isAuthenticated: user !== null }),
    [user, isGuest, login, register, loginAsGuest, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
