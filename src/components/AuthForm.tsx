import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const authInputClass =
  "w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2";
export const authLabelClass =
  "font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2";

// Sign-in / sign-up form used on /account and at checkout. Dev-only:
// accounts live in this browser's localStorage.
export function AuthForm() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<"signIn" | "signUp">("signIn");
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const email = form.email.trim();
    if (!EMAIL_RE.test(email) || form.password.length < 8) {
      setError("Enter a valid email and a password of 8+ characters.");
      return;
    }
    if (mode === "signUp") {
      if (form.password !== form.confirm) {
        setError("Passwords don't match.");
        return;
      }
      const res = await signUp(form.name.trim() || email.split("@")[0], email, form.password);
      if (res === "exists") {
        setError("An account with this email already exists.");
        return;
      }
      toast.success("Account created. Welcome!");
    } else {
      const res = await signIn(email, form.password);
      if (res === "notFound") {
        setError("No account found for this email.");
        return;
      }
      if (res === "wrongPassword") {
        setError("Wrong password.");
        return;
      }
      toast.success("Welcome back!");
    }
    setForm({ name: "", email: "", password: "", confirm: "" });
  };

  return (
    <div className="space-y-8">
      {/* Mode toggle */}
      <div className="flex border-b border-foreground font-mono text-[10px] uppercase tracking-[0.22em]">
        {(
          [
            { id: "signIn", label: "Sign In" },
            { id: "signUp", label: "Sign Up" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setError("");
            }}
            className={`flex-1 pb-3 transition-colors ${
              mode === m.id
                ? "text-foreground border-b-2 border-foreground -mb-px font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        {mode === "signUp" && (
          <div>
            <label htmlFor="name" className={authLabelClass}>
              Full Name
            </label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={authInputClass}
            />
          </div>
        )}
        <div>
          <label htmlFor="email" className={authLabelClass}>
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={authInputClass}
          />
        </div>
        <div>
          <label htmlFor="password" className={authLabelClass}>
            Password · 8+ characters
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={8}
            autoComplete={mode === "signUp" ? "new-password" : "current-password"}
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className={authInputClass}
          />
        </div>
        {mode === "signUp" && (
          <div>
            <label htmlFor="confirm" className={authLabelClass}>
              Confirm Password
            </label>
            <input
              id="confirm"
              type="password"
              required
              autoComplete="new-password"
              value={form.confirm}
              onChange={(e) => setForm({ ...form, confirm: e.target.value })}
              className={authInputClass}
            />
          </div>
        )}

        {error && (
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-foreground text-background px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
        >
          {mode === "signUp" ? "Create Account" : "Sign In"}
        </button>
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground text-center">
          Dev Mode — accounts live in this browser only.
        </p>
      </form>
    </div>
  );
}
