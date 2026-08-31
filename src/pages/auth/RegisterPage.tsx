import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, CheckCircle } from "lucide-react";

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters", pass: password.length >= 8 },
    { label: "Uppercase", pass: /[A-Z]/.test(password) },
    { label: "Number", pass: /[0-9]/.test(password) },
    { label: "Symbol", pass: /[^a-zA-Z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.pass).length;
  const colors = ["bg-red-500", "bg-red-500", "bg-amber-500", "bg-amber-500", "bg-emerald-500"];

  return (
    <div className="mt-2">
      <div className="flex gap-1 mb-1">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-1 flex-1 rounded-full ${i < score ? colors[score] : "bg-gray-200 dark:bg-gray-700"}`} />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-0.5">
        {checks.map((c) => (
          <span key={c.label} className={`text-xs ${c.pass ? "text-emerald-600 dark:text-emerald-400" : "text-gray-400"}`}>
            {c.pass ? "✓" : "○"} {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPw, setShowPw] = useState(false);
  const [form, setForm] = useState({
    name: "", mobile: "", email: "", password: "", confirm: "",
    address: "", state: "Tamil Nadu", district: "", idType: "aadhaar",
    consent: false,
  });

  const update = (field: string, val: string | boolean) => setForm((f) => ({ ...f, [field]: val }));

  if (step === 2) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0B1220] flex items-center justify-center p-4">
        <div className="w-full max-w-sm text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Registration Successful</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">A verification OTP has been sent to your mobile number. For this demo, proceed directly to login.</p>
          <button onClick={() => navigate("/login")} className="bg-[#1a3a5c] dark:bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:opacity-90">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1220] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1a3a5c] dark:bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold font-mono">LR</span>
            </div>
            <span className="text-sm font-bold text-[#1a3a5c] dark:text-white">LandVerify</span>
          </Link>
        </div>

        <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Create Account</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Register to access land registration services</p>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input value={form.name} onChange={(e) => update("name", e.target.value)} className="input-field" placeholder="Ravi Kumar" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile Number</label>
                <input value={form.mobile} onChange={(e) => update("mobile", e.target.value)} className="input-field" placeholder="9876543210" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className="input-field" placeholder="you@example.com" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
                <select value={form.state} onChange={(e) => update("state", e.target.value)} className="input-field">
                  <option>Tamil Nadu</option>
                  <option>Karnataka</option>
                  <option>Kerala</option>
                  <option>Andhra Pradesh</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">District</label>
                <input value={form.district} onChange={(e) => update("district", e.target.value)} className="input-field" placeholder="Chennai" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Address</label>
              <input value={form.address} onChange={(e) => update("address", e.target.value)} className="input-field" placeholder="Street, Area, City" />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">ID Proof Type</label>
              <select value={form.idType} onChange={(e) => update("idType", e.target.value)} className="input-field">
                <option value="aadhaar">Aadhaar Card</option>
                <option value="pan">PAN Card</option>
                <option value="passport">Passport</option>
                <option value="voter">Voter ID</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => update("password", e.target.value)}
                  className="input-field pr-10"
                  placeholder="Create a strong password"
                />
                <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {form.password && <PasswordStrength password={form.password} />}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Confirm Password</label>
              <input
                type="password"
                value={form.confirm}
                onChange={(e) => update("confirm", e.target.value)}
                className={`input-field ${form.confirm && form.confirm !== form.password ? "border-red-400" : ""}`}
                placeholder="Repeat password"
              />
              {form.confirm && form.confirm !== form.password && (
                <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
              )}
            </div>

            <label className="flex items-start gap-2">
              <input type="checkbox" checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-0.5" />
              <span className="text-xs text-gray-600 dark:text-gray-400">
                I agree to the Terms of Service and Privacy Policy. I consent to the processing of my personal data for land registration purposes.
              </span>
            </label>

            <button
              onClick={() => setStep(2)}
              disabled={!form.name || !form.email || !form.password || !form.consent || form.password !== form.confirm}
              className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              Create Account
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
