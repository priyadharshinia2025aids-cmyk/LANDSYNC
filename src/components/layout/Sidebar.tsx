import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Map, Search, FileText, ClipboardList,
  ShieldCheck, Bell, User, HelpCircle, Users, Database,
  ScrollText, Settings, Briefcase, ChevronLeft, ChevronRight,
  LogOut
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import type { Role } from "../../types";

interface NavItem {
  icon: React.ElementType;
  label: string;
  to: string;
  roles: Role[];
}

const NAV_ITEMS: NavItem[] = [
  { icon: LayoutDashboard, label: "Dashboard", to: "/dashboard", roles: ["citizen"] },
  { icon: Briefcase, label: "My Cases", to: "/officer/cases", roles: ["officer"] },
  { icon: LayoutDashboard, label: "Analytics", to: "/admin", roles: ["admin", "superadmin"] },
  { icon: Map, label: "GIS Explorer", to: "/gis", roles: ["citizen", "officer", "admin", "superadmin"] },
  { icon: Search, label: "Parcel Search", to: "/parcels", roles: ["citizen", "officer", "admin", "superadmin"] },
  { icon: FileText, label: "Documents", to: "/documents", roles: ["citizen", "officer", "admin", "superadmin"] },
  { icon: ClipboardList, label: "Applications", to: "/applications", roles: ["citizen", "officer", "admin", "superadmin"] },
  { icon: ShieldCheck, label: "Verification", to: "/verify", roles: ["officer", "admin", "superadmin"] },
  { icon: Users, label: "User Management", to: "/admin/users", roles: ["admin", "superadmin"] },
  { icon: Database, label: "Data Sources", to: "/admin/sources", roles: ["admin", "superadmin"] },
  { icon: ScrollText, label: "Audit Logs", to: "/admin/audit", roles: ["admin", "superadmin"] },
  { icon: Settings, label: "Settings", to: "/admin/settings", roles: ["admin", "superadmin"] },
  { icon: Bell, label: "Notifications", to: "/notifications", roles: ["citizen", "officer", "admin", "superadmin"] },
  { icon: User, label: "Profile", to: "/profile", roles: ["citizen", "officer", "admin", "superadmin"] },
  { icon: HelpCircle, label: "Help", to: "/help", roles: ["citizen", "officer", "admin", "superadmin"] },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const role = user?.role ?? "citizen";

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className={`flex flex-col h-full bg-[#0f1f35] text-white transition-all duration-300 ${collapsed ? "w-14" : "w-56"} flex-shrink-0`}>
      {/* Logo */}
      <div className="flex items-center gap-2 px-3 py-4 border-b border-white/10">
        <div className="w-8 h-8 flex-shrink-0 bg-[var(--color-accent)] rounded flex items-center justify-center">
          <span className="text-white text-xs font-bold font-mono">LR</span>
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-xs font-bold leading-tight text-white truncate">Land Registry</p>
            <p className="text-[10px] text-white/50 truncate">Smart India Hackathon</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto overflow-x-hidden">
        {visibleItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 mx-1 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            <item.icon className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/10 p-2">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span>Sign out</span>}
        </button>
        <button
          onClick={onToggle}
          className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm text-white/40 hover:bg-white/10 hover:text-white/80 transition-colors mt-1"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4 flex-shrink-0" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
