import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Browser-only account store for development — user records, sessions,
// orders and saved cards all live in localStorage. Nothing leaves the
// browser; no real credentials are verified and no payments are made.

export type SavedAddress = { line: string; city: string; postcode: string };
export type SavedCard = { brand: string; last4: string; expiry: string };
export type AccountOrderItem = { name: string; qty: number; price: number };
export type AccountOrder = {
  id: string;
  date: string;
  total: number;
  collection?: string;
  collectionTime?: string;
  payment?: string;
  items: AccountOrderItem[];
};

export type Account = {
  name: string;
  email: string;
  phone?: string;
  address?: SavedAddress;
  card?: SavedCard;
  orders: AccountOrder[];
};

type StoredUser = Account & { passwordHash: string };

export type AuthResult = "ok" | "notFound" | "wrongPassword" | "exists";

type AuthContextValue = {
  account: Account | null;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signOut: () => void;
  updateProfile: (patch: { name?: string; phone?: string; address?: SavedAddress }) => void;
  saveCard: (card: SavedCard) => void;
  removeCard: () => void;
  addOrder: (order: AccountOrder) => void;
  deleteAccount: () => void;
};

const USERS_KEY = "rugre-users";
const SESSION_KEY = "rugre-account";

const AuthContext = createContext<AuthContextValue | null>(null);

async function hashPassword(email: string, password: string): Promise<string> {
  const data = new TextEncoder().encode(`${email.toLowerCase()}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function readUsers(): Record<string, StoredUser> {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Record<string, StoredUser>) : {};
  } catch {
    return {};
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<Record<string, StoredUser>>({});
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // hydrate from localStorage on mount
  useEffect(() => {
    setUsers(readUsers());
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (email) setSessionEmail(email);
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  // persist after hydration (guarded so the empty initial state can't wipe storage)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
      if (sessionEmail) {
        localStorage.setItem(SESSION_KEY, sessionEmail);
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore quota errors
    }
  }, [users, sessionEmail, hydrated]);

  const stored = sessionEmail ? users[sessionEmail] : undefined;
  const account: Account | null = stored
    ? {
        name: stored.name,
        email: stored.email,
        phone: stored.phone,
        address: stored.address,
        card: stored.card,
        orders: stored.orders ?? [],
      }
    : null;

  const patchUser = (email: string, patch: Partial<StoredUser>) =>
    setUsers((prev) => (prev[email] ? { ...prev, [email]: { ...prev[email], ...patch } } : prev));

  const value: AuthContextValue = {
    account,
    signIn: async (email, password) => {
      const key = email.trim().toLowerCase();
      const user = users[key];
      if (!user) return "notFound";
      if (user.passwordHash !== (await hashPassword(key, password))) return "wrongPassword";
      setSessionEmail(key);
      return "ok";
    },
    signUp: async (name, email, password) => {
      const key = email.trim().toLowerCase();
      if (users[key]) return "exists";
      const passwordHash = await hashPassword(key, password);
      setUsers((prev) => ({
        ...prev,
        [key]: { name: name.trim() || key.split("@")[0], email: key, passwordHash, orders: [] },
      }));
      setSessionEmail(key);
      return "ok";
    },
    signOut: () => setSessionEmail(null),
    updateProfile: (patch) => sessionEmail && patchUser(sessionEmail, patch),
    saveCard: (card) => sessionEmail && patchUser(sessionEmail, { card }),
    removeCard: () => sessionEmail && patchUser(sessionEmail, { card: undefined }),
    addOrder: (order) => {
      if (!sessionEmail) return;
      setUsers((prev) => {
        const user = prev[sessionEmail];
        if (!user) return prev;
        return { ...prev, [sessionEmail]: { ...user, orders: [order, ...(user.orders ?? [])] } };
      });
    },
    deleteAccount: () => {
      if (!sessionEmail) return;
      setUsers((prev) => {
        const next = { ...prev };
        delete next[sessionEmail];
        return next;
      });
      setSessionEmail(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// The refresh boundary can safely export hooks alongside provider components.
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
