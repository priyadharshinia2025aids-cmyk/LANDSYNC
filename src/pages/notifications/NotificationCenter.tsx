import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { DEMO_NOTIFICATIONS } from "../../data/demo";
import { NotificationPanel } from "../../components/ui/NotificationPanel";
import type { Notification } from "../../types";

export default function NotificationCenter() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(
    DEMO_NOTIFICATIONS.filter((n) => n.userId === user?.id)
  );
  const [typeFilter, setTypeFilter] = useState<string>("");

  const filtered = typeFilter ? notifications.filter((n) => n.type === typeFilter) : notifications;
  const unread = notifications.filter((n) => !n.read).length;

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">{unread} unread of {notifications.length} total</p>
        </div>
        {unread > 0 && (
          <button onClick={markAllRead} className="flex items-center gap-1.5 text-sm text-blue-600 dark:text-blue-400 hover:underline">
            <CheckCheck className="w-4 h-4" /> Mark all read
          </button>
        )}
      </div>

      {/* Type filter */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {["", "info", "success", "warning", "error"].map((type) => (
          <button
            key={type}
            onClick={() => setTypeFilter(type)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors capitalize ${typeFilter === type ? "bg-[#1a3a5c] dark:bg-blue-600 text-white" : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400"}`}
          >
            {type === "" ? "All" : type}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center py-12 text-gray-400">
            <Bell className="w-8 h-8 mb-2" />
            <p className="text-sm">No notifications</p>
          </div>
        ) : (
          <NotificationPanel notifications={filtered} onMarkRead={markRead} />
        )}
      </div>
    </div>
  );
}
