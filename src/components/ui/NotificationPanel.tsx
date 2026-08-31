import { useNavigate } from "react-router-dom";
import { Bell, CheckCircle, AlertTriangle, Info, AlertCircle } from "lucide-react";
import type { Notification } from "../../types";

const TYPE_ICONS = {
  success: CheckCircle,
  warning: AlertTriangle,
  info: Info,
  error: AlertCircle,
};

const TYPE_COLORS = {
  success: "text-emerald-500",
  warning: "text-amber-500",
  info: "text-blue-500",
  error: "text-red-500",
};

function formatRelative(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000);
  const mins = Math.floor(diff / 60000);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  return `${mins}m ago`;
}

interface NotificationPanelProps {
  notifications: Notification[];
  onMarkRead?: (id: string) => void;
  maxItems?: number;
}

export function NotificationPanel({ notifications, onMarkRead, maxItems }: NotificationPanelProps) {
  const navigate = useNavigate();
  const items = maxItems ? notifications.slice(0, maxItems) : notifications;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-8 text-gray-400">
        <Bell className="w-8 h-8 mb-2" />
        <p className="text-sm">No notifications</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100 dark:divide-gray-700">
      {items.map((n) => {
        const Icon = TYPE_ICONS[n.type];
        return (
          <div
            key={n.id}
            onClick={() => {
              onMarkRead?.(n.id);
              if (n.link) navigate(n.link);
            }}
            className={`flex gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${!n.read ? "bg-blue-50/50 dark:bg-blue-900/5" : ""}`}
          >
            <Icon className={`w-4 h-4 flex-shrink-0 mt-0.5 ${TYPE_COLORS[n.type]}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm ${!n.read ? "font-semibold text-gray-900 dark:text-white" : "text-gray-700 dark:text-gray-300"}`}>{n.title}</p>
                {!n.read && <span className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1.5" />}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{n.message}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 font-mono">{formatRelative(n.createdAt)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default NotificationPanel;
