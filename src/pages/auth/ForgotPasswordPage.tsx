import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"email" | "otp" | "newpw" | "success">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [pw, setPw] = useState("");
  const [loading, setLoading] = useState(false);

  const next = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    if (step === "email") setStep("otp");
    else if (step === "otp") setStep("newpw");
    else if (step === "newpw") setStep("success");
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0B1220] flex items-center justify-center p-4">
        <div className="text-center w-full max-w-sm">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Password Reset Successful</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Your password has been updated. You can now sign in with your new password.</p>
          <button onClick={() => navigate("/login")} className="bg-[#1a3a5c] dark:bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold">
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0B1220] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-xl p-8 shadow-sm">
          <Link to="/login" className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to login
          </Link>

          {step === "email" && (
            <>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Forgot Password</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter your email address and we will send you an OTP.</p>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field mb-4"
                placeholder="you@example.com"
              />
              <button onClick={next} disabled={!email || loading} className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold disabled:opacity-50">
                {loading ? "Sending..." : "Send OTP"}
              </button>
            </>
          )}

          {step === "otp" && (
            <>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Enter OTP</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">A 6-digit OTP has been sent to <span className="font-medium">{email}</span>. For demo, enter any 6 digits.</p>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">One-Time Password</label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.slice(0, 6))}
                className="input-field mb-4 font-mono text-lg tracking-[0.3em] text-center"
                placeholder="______"
                maxLength={6}
              />
              <button onClick={next} disabled={otp.length < 6 || loading} className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold disabled:opacity-50">
                {loading ? "Verifying..." : "Verify OTP"}
              </button>
            </>
          )}

          {step === "newpw" && (
            <>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-1">New Password</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter your new password below.</p>
              <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">New Password</label>
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                className="input-field mb-4"
                placeholder="••••••••"
              />
              <button onClick={next} disabled={pw.length < 8 || loading} className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2.5 rounded-lg text-sm font-semibold disabled:opacity-50">
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
