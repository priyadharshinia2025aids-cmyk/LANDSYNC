import { useState } from "react";
import { Plus, UserCheck, UserX } from "lucide-react";
import { DEMO_USERS } from "../../data/demo";
import { DataTable } from "../../components/ui/Table";
import { Modal } from "../../components/ui/Modal";
import type { User } from "../../types";

export default function UserManagement() {
  const [users, setUsers] = useState(DEMO_USERS);
  const [showAdd, setShowAdd] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "citizen" as const, mobile: "" });

  const toggle = (id: string) => {
    setUsers((prev) => prev.map((u) => u.id === id ? { ...u, isActive: !u.isActive } : u));
  };

  const columns = [
    { key: "name", label: "Name", render: (row: User) => <span className="font-semibold text-gray-900 dark:text-white">{row.name}</span> },
    { key: "email", label: "Email", render: (row: User) => <span className="text-xs font-mono text-gray-600 dark:text-gray-400">{row.email}</span> },
    { key: "role", label: "Role", render: (row: User) => <span className="text-xs font-mono uppercase bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300 px-2 py-0.5 rounded">{row.role}</span> },
    { key: "district", label: "District", render: (row: User) => <span className="text-xs text-gray-500">{row.district ?? "—"}</span> },
    { key: "isActive", label: "Status", render: (row: User) => (
      <span className={`text-xs font-mono font-semibold ${row.isActive ? "text-emerald-600" : "text-red-500"}`}>
        {row.isActive ? "ACTIVE" : "INACTIVE"}
      </span>
    )},
    { key: "lastLogin", label: "Last Login", render: (row: User) => <span className="text-xs font-mono text-gray-500">{row.lastLogin ? new Date(row.lastLogin).toLocaleDateString("en-IN") : "—"}</span> },
    { key: "actions", label: "", render: (row: User) => (
      <button
        onClick={(e) => { e.stopPropagation(); toggle(row.id); }}
        className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${row.isActive ? "text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20" : "text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20"}`}
      >
        {row.isActive ? <><UserX className="w-3 h-3" /> Deactivate</> : <><UserCheck className="w-3 h-3" /> Activate</>}
      </button>
    )},
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">User Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{users.length} registered users</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-[#1a3a5c] dark:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90">
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        <DataTable columns={columns as never} data={users as never[]} keyField="id" pageSize={10} />
      </div>

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New User" size="md">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
            <input value={newUser.name} onChange={(e) => setNewUser((u) => ({ ...u, name: e.target.value }))} className="input-field" placeholder="Full name" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
            <input type="email" value={newUser.email} onChange={(e) => setNewUser((u) => ({ ...u, email: e.target.value }))} className="input-field" placeholder="email@example.com" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
            <select value={newUser.role} onChange={(e) => setNewUser((u) => ({ ...u, role: e.target.value as never }))} className="input-field">
              <option value="citizen">Citizen</option>
              <option value="officer">Officer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button
            onClick={() => {
              setUsers((prev) => [...prev, { ...newUser, id: `u${prev.length + 1}`, state: "Tamil Nadu", createdAt: new Date().toISOString(), isActive: true }]);
              setShowAdd(false);
            }}
            className="w-full bg-[#1a3a5c] dark:bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:opacity-90"
          >
            Create User
          </button>
        </div>
      </Modal>
    </div>
  );
}
