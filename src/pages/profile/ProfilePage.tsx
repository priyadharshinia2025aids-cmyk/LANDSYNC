import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../components/ui/Toast";
import { SectionCard } from "../../components/ui/Card";
import { DEMO_AUDIT_LOGS } from "../../data/demo";
import { Shield, User } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name ?? "", mobile: user?.mobile ?? "", district: user?.district ?? "" });

  const myLogs = DEMO_AUDIT_LOGS.filter((l) => l.userId === user?.id).slice(0, 5);

  const save = () => {
    setEditing(false);
    showToast({ type: "success", title: "Profile updated", message: "Your profile information has been saved." });
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-xl font-bold text-gray-900 dark:text-white">My Profile</h1>

      {/* Personal info */}
      <SectionCard
        title="Personal Information"
        action={
          editing ? (
            <div className="flex gap-2">
              <button onClick={save} className="text-xs bg-[#1a3a5c] dark:bg-blue-600 text-white px-3 py-1 rounded-md hover:opacity-90">Save</button>
              <button onClick={() => setEditing(false)} className="text-xs text-gray-500 hover:underline">Cancel</button>
            </div>
          ) : (
            <button onClick={() => setEditing(true)} className="text-xs text-blue-600 dark:text-blue-400 hover:underline">Edit</button>
          )
        }
      >
        <div className="flex items-start gap-4 mb-4">
          <div className="w-14 h-14 rounded-full bg-[#1a3a5c] dark:bg-blue-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {user?.name.charAt(0)}
          </div>
          <div>
            {editing ? (
              <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="input-field mb-1" />
            ) : (
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">{user?.name}</h2>
            )}
            <p className="text-xs font-mono text-gray-500 dark:text-gray-400">{user?.email}</p>
            <span className="text-xs bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded font-mono uppercase">{user?.role}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Mobile</label>
            {editing ? (
              <input value={form.mobile} onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))} className="input-field" />
            ) : (
              <p className="text-sm text-gray-900 dark:text-white font-mono">{user?.mobile}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">District</label>
            {editing ? (
              <input value={form.district} onChange={(e) => setForm((f) => ({ ...f, district: e.target.value }))} className="input-field" />
            ) : (
              <p className="text-sm text-gray-900 dark:text-white">{user?.district ?? "—"}</p>
            )}
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">State</label>
            <p className="text-sm text-gray-900 dark:text-white">{user?.state ?? "—"}</p>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Member Since</label>
            <p className="text-sm text-gray-900 dark:text-white font-mono">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-IN") : "—"}</p>
          </div>
        </div>
      </SectionCard>

      {/* Security */}
      <SectionCard title="Security" icon={Shield as never}>
        <div className="space-y-3">
          <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Password</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Last changed: 60 days ago</p>
            </div>
            <button className="text-xs text-blue-600 dark:text-blue-400 hover:underline">Change</button>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-700">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">OTP via mobile number</p>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 px-2 py-0.5 rounded font-mono">ENABLED</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Last Login</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">{user?.lastLogin ? new Date(user.lastLogin).toLocaleString("en-IN") : "—"}</p>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Activity log */}
      <SectionCard title="Recent Activity" subtitle="Your last 5 actions">
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {myLogs.map((log) => (
            <div key={log.id} className="py-2 flex items-center justify-between">
              <div>
                <p className="text-xs font-mono font-medium text-gray-900 dark:text-white">{log.action}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{log.resource}: {log.resourceId}</p>
              </div>
              <span className="text-xs font-mono text-gray-400">{new Date(log.timestamp).toLocaleDateString("en-IN")}</span>
            </div>
          ))}
          {myLogs.length === 0 && <p className="text-sm text-gray-400 py-4 text-center">No activity recorded</p>}
        </div>
      </SectionCard>
    </div>
  );
}
