import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, Shield, Sun, Moon } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { getDashboardRoute } from "../../contexts/AuthContext";

const DEMO_ACCOUNTS = [
  { label: "Citizen", email: "citizen@demo.in", role: "Priya Sharma" },
  { label: "Officer", email: "officer@demo.in", role: "Rajesh Kumar" },
  { label: "Admin", email: "admin@demo.in", role: "Meena Iyer" },
  { label: "Super Admin", email: "super@demo.in", role: "Suresh Pillai" },
];

export default function LoginPage() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      const stored = JSON.parse(localStorage.getItem("lrs_user") ?? "{}");
      navigate(getDashboardRoute(stored.role));
    } else {
      setError(result.error ?? "Login failed");
    }
  };

  const handleDemo = async (demoEmail: string) => {
    setError("");
    setLoading(true);
    const result = await login(demoEmail, "demo123");
    setLoading(false);
    if (result.success) {
      const stored = JSON.parse(localStorage.getItem("lrs_user") ?? "{}");
      navigate(getDashboardRoute(stored.role));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1220] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1a3a5c] dark:bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold font-mono">LR</span>
            </div>
            <span className="text-sm font-bold text-[#1a3a5c] dark:text-white">LandVerify</span>
          </Link>
          <button onClick={toggleTheme} className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Sign in</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Access the Land Registration Platform</p>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2 mb-4">
              <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-3 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-3 py-2 pr-10 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <Link to="/forgot-password" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          {/* Security indicator */}
          <div className="flex items-center gap-2 mt-4 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-xs text-gray-500 dark:text-gray-400">Secured with TLS 1.3 — Demo Environment</span>
          </div>

          {/* Demo quick login */}
          <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700">
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center mb-3 font-mono uppercase tracking-wider">Quick Demo Access</p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  onClick={() => handleDemo(acc.email)}
                  disabled={loading}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-60"
                >
                  <p className="text-xs font-semibold text-[#1a3a5c] dark:text-blue-400">{acc.label}</p>
                  <p className="text-xs text-gray-400 truncate">{acc.role}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-2">All demo accounts use password: <span className="font-mono">demo123</span></p>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          No account?{" "}
          <Link to="/register" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            Register now
          </Link>
        </p>
      </div>
    </div>
  );
}
