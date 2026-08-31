import type { TimelineEvent } from "../../types";

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

const STATUS_COLORS: Record<string, string> = {
  submitted: "bg-blue-500",
  under_review: "bg-amber-500",
  approved: "bg-emerald-500",
  rejected: "bg-red-500",
  correction_requested: "bg-orange-500",
  on_hold: "bg-gray-500",
};

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="relative space-y-0">
      {events.map((event, index) => (
        <div key={event.id} className="flex gap-4 relative">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full flex-shrink-0 mt-1 z-10 ${event.status ? STATUS_COLORS[event.status] : "bg-blue-500"}`} />
            {index < events.length - 1 && (
              <div className="w-px flex-1 bg-gray-200 dark:bg-gray-700 my-1" />
            )}
          </div>
          <div className="pb-4 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-gray-900 dark:text-white">{event.action}</span>
              <span className="text-xs text-gray-400">by {event.actor}</span>
            </div>
            {event.detail && (
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{event.detail}</p>
            )}
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 font-mono">{formatDateTime(event.timestamp)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Timeline;
