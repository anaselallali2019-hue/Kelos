import { NavLink } from "react-router-dom";
import {
  CalendarDays,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Settings,
  Timer,
  Users,
  Wallet,
  BarChart3
} from "lucide-react";
import clsx from "clsx";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/clients", label: "Clients", icon: Users },
  { to: "/matters", label: "Matters", icon: FolderKanban },
  { to: "/time", label: "Time tracking", icon: Timer },
  { to: "/billing", label: "Billing", icon: Wallet },
  { to: "/documents", label: "Documents", icon: FileText },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings }
];

const Sidebar = () => {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white px-4 py-6">
      <div className="flex items-center gap-3 px-2 pb-6">
        <div className="h-10 w-10 rounded-xl bg-brand-500 text-white flex items-center justify-center font-semibold">
          KC
        </div>
        <div>
          <p className="text-sm uppercase tracking-widest text-slate-400">Cabinet</p>
          <p className="font-semibold text-slate-900">Kleos Vision</p>
        </div>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-600 hover:bg-slate-100"
                )
              }
            >
              <Icon size={18} />
              {item.label}
            </NavLink>
          );
        })}
      </nav>
      <div className="mt-10 rounded-2xl bg-slate-900 text-white p-4">
        <p className="text-xs uppercase tracking-widest text-slate-400">Kleos Pro</p>
        <p className="mt-2 text-sm font-semibold">Analytics & Billing Ready</p>
        <p className="mt-1 text-xs text-slate-300">
          Microservices + Kafka for real-time flow.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
