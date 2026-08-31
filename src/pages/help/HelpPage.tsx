import { useState } from "react";
import { ChevronDown, ChevronUp, Mail, Phone, MessageCircle } from "lucide-react";

const FAQS = [
  { q: "How do I track my application status?", a: "Visit the 'Track Application' page (no login required) and enter your Application ID. You can also view real-time status in your dashboard under 'My Applications'." },
  { q: "What documents are required for a mutation application?", a: "You need: Sale Deed, Patta Certificate, Encumbrance Certificate, Chitta, and Adangal. Ensure all documents are clear PDF or image files (max 10 MB each)." },
  { q: "What does a HIGH risk score mean?", a: "A risk score above 70 indicates one or more significant mismatches between your documents and official land records — such as area discrepancy, suspicious transfer pattern, or owner inconsistency. An officer will review the case carefully." },
  { q: "How long does processing take?", a: "Standard applications are processed within 5 working days. High-risk cases may take up to 15 working days as they require physical survey or additional verification." },
  { q: "Can I upload documents in Hindi or regional languages?", a: "Yes. The OCR engine supports Tamil, Telugu, Kannada, and Hindi in addition to English. Confidence scores may be lower for handwritten documents." },
  { q: "What is an Encumbrance Certificate?", a: "An Encumbrance Certificate (EC) shows all registered transactions (sales, mortgages) on a property within a specified period. It proves the property is free from legal liabilities during that time." },
  { q: "How is my data protected?", a: "All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Access is role-based and every action is logged in a tamper-evident audit trail." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 dark:border-gray-700 last:border-0">
      <button
        onClick={() => setOpen((s) => !s)}
        className="w-full flex items-start justify-between py-4 text-left gap-4"
      >
        <span className="text-sm font-medium text-gray-900 dark:text-white">{q}</span>
        {open ? <ChevronUp className="w-4 h-4 flex-shrink-0 text-gray-400" /> : <ChevronDown className="w-4 h-4 flex-shrink-0 text-gray-400" />}
      </button>
      {open && (
        <div className="pb-4">
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function HelpPage() {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">Help & Support</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Frequently asked questions and support channels</p>
      </div>

      {/* FAQ */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Frequently Asked Questions</h2>
        <div>
          {FAQS.map((faq, i) => <FAQItem key={i} {...faq} />)}
        </div>
      </div>

      {/* User Guide sections */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">User Guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { title: "Getting Started", desc: "Register, verify your identity, and explore parcels" },
            { title: "Filing an Application", desc: "Step-by-step guide for mutation and registration" },
            { title: "Understanding Risk Scores", desc: "How the AI engine computes and interprets risk" },
            { title: "Uploading Documents", desc: "File formats, size limits, and quality tips" },
            { title: "Officer Workflow", desc: "Case review, verification, and action procedures" },
            { title: "GIS Explorer Guide", desc: "Navigating the map, layers, and parcel selection" },
          ].map((guide) => (
            <div key={guide.title} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 hover:border-blue-400 dark:hover:border-blue-600 cursor-pointer transition-colors">
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-0.5">{guide.title}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{guide.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact form */}
      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg p-5">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Contact Support</h2>

        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Mail className="w-4 h-4 text-blue-500" />
            support@landverify.gov.in
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Phone className="w-4 h-4 text-emerald-500" />
            1800-XXX-XXXX (Toll-free)
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <MessageCircle className="w-4 h-4 text-purple-500" />
            Live chat (9 AM–6 PM)
          </div>
        </div>

        {sent ? (
          <div className="text-center py-4">
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">Message sent! We will respond within 24 hours.</p>
          </div>
        ) : (
          <div className="space-y-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your issue or question..."
              className="input-field min-h-[100px] resize-none"
            />
            <button
              onClick={() => { setSent(true); setMessage(""); }}
              disabled={!message.trim()}
              className="bg-[#1a3a5c] dark:bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50"
            >
              Send Message
            </button>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
        DISCLAIMER: This is a demonstration prototype for Smart India Hackathon 2026. All data shown is synthetic. Not affiliated with any government body.
      </p>
    </div>
  );
}
