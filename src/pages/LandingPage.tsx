import { useNavigate } from "react-router-dom";
import { Sun, Moon, Shield, AlertTriangle, Database, Map, FileSearch, Clock, Users, CheckCircle, ArrowRight, ChevronRight } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

export default function LandingPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const features = [
    { icon: Map, title: "GIS-Linked Cadastral View", desc: "Visualize parcel boundaries on live maps with status overlays and click-to-inspect." },
    { icon: FileSearch, title: "AI-Powered OCR Extraction", desc: "Extract structured fields from uploaded deeds, patta, and EC documents with confidence scoring." },
    { icon: Shield, title: "Automated Mismatch Detection", desc: "Cross-check 10+ fields across 6 data sources. Flag discrepancies before they become disputes." },
    { icon: Database, title: "Multi-Source Integration", desc: "Connects TNREGINET, DILRMP, CERSAI, Patta/Chitta, GIS cadastral, and court records." },
    { icon: AlertTriangle, title: "Risk Scoring Engine", desc: "Rule-based risk engine assigns 0–100 score per parcel with factor-level explanations." },
    { icon: Clock, title: "Real-Time Application Tracking", desc: "Citizens track every step of their application from submission to certificate issuance." },
    { icon: Users, title: "Role-Based Access Control", desc: "Citizen, Officer, Admin, and SuperAdmin roles with granular permission enforcement." },
    { icon: CheckCircle, title: "Tamper-Evident Audit Trail", desc: "Every action logged with actor, timestamp, IP, and resource ID for accountability." },
  ];

  const painPoints = [
    { num: "01", title: "Fragmented Data", desc: "Land records scattered across sub-registrar offices, revenue departments, and GIS agencies with no single connected view." },
    { num: "02", title: "Manual Verification", desc: "Officers manually cross-check paper documents against land registers — slow, error-prone, and opaque." },
    { num: "03", title: "Document Fraud", desc: "Forged sale deeds with altered areas or owner names pass through unchecked due to absence of automated comparison." },
    { num: "04", title: "No Citizen Visibility", desc: "Applicants receive no real-time status updates; must physically visit offices to track progress." },
    { num: "05", title: "Accountability Gaps", desc: "No audit trail for who viewed, modified, or approved land records, enabling corruption." },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1220] text-gray-900 dark:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur border-b border-gray-200 dark:border-gray-700/60">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1a3a5c] dark:bg-[#2563eb] rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold font-mono">LR</span>
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-[#1a3a5c] dark:text-white">LandVerify</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">Smart India Hackathon 2026</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 ml-8">
            {["Features", "Approach", "Impact"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#1a3a5c] dark:hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400">
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => navigate("/login")}
              className="text-sm text-[#1a3a5c] dark:text-blue-400 font-medium hover:underline px-2"
            >
              Sign in
            </button>
            <button
              onClick={() => navigate("/register")}
              className="text-sm bg-[#1a3a5c] dark:bg-[#2563eb] text-white px-4 py-1.5 rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              Register
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-full px-3 py-1 mb-6">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
            <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">Smart India Hackathon 2026 — Problem #LR-14</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-[#1a3a5c] dark:text-white mb-4">
            One Parcel.<br />
            <span className="text-[#0d7377] dark:text-cyan-400">One Connected</span><br />
            View.
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            AI-powered platform connecting land records, registration data, GIS boundaries, and encumbrance certificates — verified in seconds, not weeks.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 bg-[#1a3a5c] dark:bg-[#2563eb] text-white px-6 py-2.5 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              Access Platform <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate("/track")}
              className="flex items-center gap-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-6 py-2.5 rounded-md font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              Track Application
            </button>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 font-mono">DEMO DATA — Not Official Government Records</p>
        </div>

        {/* SVG Map Illustration */}
        <div className="relative">
          <svg viewBox="0 0 400 300" className="w-full max-w-md mx-auto" fill="none">
            {/* Background */}
            <rect width="400" height="300" rx="12" fill="#f0f4f8" className="dark:fill-gray-800" />

            {/* Grid lines */}
            {[50, 100, 150, 200, 250].map((y) => (
              <line key={y} x1="20" y1={y} x2="380" y2={y} stroke="#e2e8f0" strokeWidth="0.5" className="dark:stroke-gray-700" />
            ))}
            {[80, 160, 240, 320].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="280" stroke="#e2e8f0" strokeWidth="0.5" className="dark:stroke-gray-700" />
            ))}

            {/* Parcels */}
            <polygon points="100,80 200,80 220,140 90,150" fill="#ef4444" fillOpacity="0.7" stroke="#dc2626" strokeWidth="1.5" />
            <polygon points="220,80 310,90 300,150 220,140" fill="#10b981" fillOpacity="0.7" stroke="#059669" strokeWidth="1.5" />
            <polygon points="90,150 220,140 200,220 80,210" fill="#f59e0b" fillOpacity="0.7" stroke="#d97706" strokeWidth="1.5" />
            <polygon points="220,140 300,150 290,220 200,220" fill="#10b981" fillOpacity="0.7" stroke="#059669" strokeWidth="1.5" />
            <polygon points="310,90 370,100 360,170 300,150" fill="#8b5cf6" fillOpacity="0.7" stroke="#7c3aed" strokeWidth="1.5" />

            {/* Labels */}
            <text x="148" y="118" fill="white" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">TN-001-124-2</text>
            <text x="148" y="127" fill="white" fontSize="7" textAnchor="middle" fontFamily="monospace">HIGH RISK</text>
            <text x="258" y="120" fill="white" fontSize="8" textAnchor="middle" fontFamily="monospace" fontWeight="bold">TN-001-125-1</text>
            <text x="258" y="129" fill="white" fontSize="7" textAnchor="middle" fontFamily="monospace">VERIFIED</text>

            {/* Risk badge */}
            <rect x="100" y="58" width="82" height="18" rx="4" fill="#dc2626" />
            <text x="141" y="71" fill="white" fontSize="8" textAnchor="middle" fontFamily="monospace">⚠ MISMATCH</text>

            {/* Verified badge */}
            <rect x="218" y="58" width="72" height="18" rx="4" fill="#059669" />
            <text x="254" y="71" fill="white" fontSize="8" textAnchor="middle" fontFamily="monospace">✓ VERIFIED</text>

            {/* Compass */}
            <circle cx="360" cy="40" r="14" fill="white" stroke="#e2e8f0" strokeWidth="1" />
            <text x="360" y="37" textAnchor="middle" fontSize="9" fill="#1a3a5c" fontWeight="bold">N</text>
            <line x1="360" y1="28" x2="360" y2="34" stroke="#1a3a5c" strokeWidth="1.5" />

            {/* Legend */}
            <rect x="20" y="248" width="8" height="8" rx="1" fill="#ef4444" fillOpacity="0.7" />
            <text x="32" y="257" fill="#6b7280" fontSize="8" fontFamily="monospace">Mismatch</text>
            <rect x="88" y="248" width="8" height="8" rx="1" fill="#10b981" fillOpacity="0.7" />
            <text x="100" y="257" fill="#6b7280" fontSize="8" fontFamily="monospace">Verified</text>
            <rect x="156" y="248" width="8" height="8" rx="1" fill="#f59e0b" fillOpacity="0.7" />
            <text x="168" y="257" fill="#6b7280" fontSize="8" fontFamily="monospace">Pending</text>
            <rect x="224" y="248" width="8" height="8" rx="1" fill="#8b5cf6" fillOpacity="0.7" />
            <text x="236" y="257" fill="#6b7280" fontSize="8" fontFamily="monospace">Encumbrance</text>
          </svg>

          {/* Floating card */}
          <div className="absolute bottom-4 left-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 shadow-lg">
            <p className="text-xs font-mono font-bold text-red-600">TN-001-124-2</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Area mismatch: 0.30 ac</p>
            <p className="text-xs font-mono text-red-500">Risk: 82/100</p>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section id="features" className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#1a3a5c] dark:text-white mb-2">Why This Platform</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10">Five systemic failures in land administration that we solve.</p>
          <div className="grid md:grid-cols-5 gap-4">
            {painPoints.map((p) => (
              <div key={p.num} className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <span className="text-2xl font-black font-mono text-gray-200 dark:text-gray-700">{p.num}</span>
                <h3 className="text-sm font-bold text-[#1a3a5c] dark:text-white mt-1 mb-1">{p.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-[#1a3a5c] dark:text-white mb-2">Our Approach</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-10">A connected verification pipeline from document upload to officer decision.</p>
        <div className="flex flex-wrap md:flex-nowrap items-center gap-0">
          {["Document Upload", "OCR Extraction", "Cross-Source Check", "Risk Scoring", "Officer Review", "Citizen Notification"].map((step, i, arr) => (
            <div key={step} className="flex items-center">
              <div className="flex flex-col items-center text-center min-w-[90px]">
                <div className="w-10 h-10 rounded-full bg-[#1a3a5c] dark:bg-blue-600 text-white flex items-center justify-center text-sm font-bold font-mono mb-2">
                  {i + 1}
                </div>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{step}</p>
              </div>
              {i < arr.length - 1 && (
                <ChevronRight className="w-4 h-4 text-gray-300 dark:text-gray-600 flex-shrink-0 mx-1" />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-[#1a3a5c] dark:text-white mb-2">Key Features</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10">Production-grade capabilities for citizens, officers, and administrators.</p>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {features.map((f) => (
              <div key={f.title} className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-[#0d7377] dark:hover:border-cyan-600 transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-3 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/20 transition-colors">
                  <f.icon className="w-5 h-5 text-[#1a3a5c] dark:text-blue-400 group-hover:text-[#0d7377] dark:group-hover:text-teal-400" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{f.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section id="impact" className="py-16 max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-[#1a3a5c] dark:text-white mb-10 text-center">Impact</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: "For Citizens", items: ["Real-time application status", "No office visits for status checks", "Transparent verification results", "Faster land ownership proofs"] },
            { label: "For Officers", items: ["AI-assisted mismatch detection", "Priority queue by risk score", "Full parcel context in one screen", "Structured approval workflow"] },
            { label: "For Governance", items: ["Tamper-evident audit trail", "Cross-department data integrity", "Fraud detection at scale", "Exportable compliance reports"] },
          ].map((col) => (
            <div key={col.label} className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
              <h3 className="text-sm font-bold text-[#1a3a5c] dark:text-white mb-3">{col.label}</h3>
              <ul className="space-y-2">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-3.5 h-3.5 text-[#0d7377] dark:text-teal-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1a3a5c] dark:bg-gray-900 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Try the Demo</h2>
            <p className="text-blue-200 dark:text-gray-400 text-sm">Login as any role to explore all platform features.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/login")}
              className="bg-white text-[#1a3a5c] px-5 py-2 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate("/track")}
              className="border border-blue-400 dark:border-gray-600 text-white px-5 py-2 rounded-md text-sm font-medium hover:bg-white/10 transition-colors"
            >
              Track Application
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700/60 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#1a3a5c] rounded flex items-center justify-center">
              <span className="text-white text-[8px] font-bold">LR</span>
            </div>
            <span className="text-sm text-gray-500 dark:text-gray-400">LandVerify — Smart India Hackathon 2026</span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
            DISCLAIMER: This is a demonstration prototype. All data shown is synthetic and for evaluation purposes only. Not affiliated with any government body.
          </p>
        </div>
      </footer>
    </div>
  );
}
