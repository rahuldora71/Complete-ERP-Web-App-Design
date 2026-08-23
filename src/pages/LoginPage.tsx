import { useState } from "react";
import { Scissors, Eye, EyeOff } from "lucide-react";
import Button from "../components/ui/Button";
import { cn } from "../lib/utils";
import type { AppUser } from "../types";

interface LoginPageProps {
  onLogin: (user: AppUser) => void;
}

const DEMO_ACCOUNTS = [
  { label: "Owner", code: "EMP-001", role: "owner" as const },
  { label: "Manager", code: "EMP-002", role: "manager" as const },
  { label: "Receptionist", code: "EMP-003", role: "receptionist" as const },
  { label: "Worker", code: "EMP-005", role: "worker" as const },
];

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      setLoading(false);
      if (code === "EMP-001" && password === "password") {
        onLogin({ id: "w-001", name: "Rajesh Kumar", role: "owner", employeeCode: "EMP-001" });
      } else if (code && password === "password") {
        const acc = DEMO_ACCOUNTS.find((a) => a.code === code);
        if (acc) {
          onLogin({ id: `w-${acc.code.split("-")[1]}`, name: acc.label, role: acc.role, employeeCode: acc.code });
        } else {
          setError("Invalid employee code or password.");
        }
      } else {
        setError("Invalid credentials. Use password: 'password'");
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--background)]">
      {/* Left brand panel */}
      <div className="hidden lg:flex flex-col justify-between w-96 bg-[var(--sidebar)] p-10 text-white shrink-0">
        <div>
          <div className="flex items-center gap-3 mb-12">
            <div className="size-10 rounded-lg bg-[var(--accent)] flex items-center justify-center">
              <Scissors size={20} className="text-white" />
            </div>
            <div>
              <div className="text-lg font-bold">Sarpanch</div>
              <div className="text-white/50 text-xs">Fashion Fab</div>
            </div>
          </div>
          <h1 className="text-3xl font-bold leading-tight mb-4">
            Your Complete<br />Tailoring ERP
          </h1>
          <p className="text-white/60 text-sm leading-relaxed">
            Manage customers, orders, measurements, production, billing, and delivery — all in one place.
          </p>
        </div>
        <div className="space-y-4">
          {["Customer Intake & Measurements", "Fabric Sample Tracking", "Production Pipeline", "Billing & Payments", "Alteration Management"].map((feat) => (
            <div key={feat} className="flex items-center gap-2.5 text-sm text-white/70">
              <div className="size-1.5 rounded-full bg-[var(--accent)]" />
              {feat}
            </div>
          ))}
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="size-10 rounded-lg bg-[var(--accent)] flex items-center justify-center">
              <Scissors size={20} className="text-white" />
            </div>
            <div>
              <div className="text-lg font-bold">Sarpanch Fashion Fab</div>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-1">Welcome back</h2>
          <p className="text-sm text-[var(--muted-foreground)] mb-6">Sign in to your account</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Employee Code</label>
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="EMP-001"
                autoFocus
                className="mt-1 w-full h-10 px-3 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--muted-foreground)]">Password</label>
              <div className="relative mt-1">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 px-3 pr-10 rounded border border-[var(--border)] bg-[var(--card)] text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            {error && <p className="text-xs text-[var(--destructive)]">{error}</p>}
            <Button type="submit" variant="accent" size="lg" className="w-full" loading={loading}>
              Sign In
            </Button>
          </form>

          <div className="mt-6 pt-5 border-t border-[var(--border)]">
            <p className="text-xs text-[var(--muted-foreground)] mb-3 font-medium">Demo accounts (password: <code className="font-mono bg-[var(--muted)] px-1 rounded">password</code>)</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.code}
                  onClick={() => { setCode(acc.code); setPassword("password"); }}
                  className="h-9 px-3 text-xs font-medium rounded border border-[var(--border)] text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors text-left"
                >
                  <span className="font-semibold text-[var(--foreground)]">{acc.label}</span>
                  <span className="block font-mono text-[10px] opacity-60">{acc.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
