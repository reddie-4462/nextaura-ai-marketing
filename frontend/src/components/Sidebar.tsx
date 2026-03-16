import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  CalendarRange, 
  Sparkles, 
  Target, 
  MessageSquare, 
  ThumbsUp, 
  BarChart3, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  HelpCircle,
  LogOut,
  Image as ImageIcon
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { useUIStore } from "@/store/useUIStore";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from "./ui/button";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: CalendarRange, label: "Campaigns", path: "/campaigns" },
  { icon: Sparkles, label: "Content Studio", path: "/content" },
  { icon: ImageIcon, label: "Poster Architect", path: "/poster" },
  { icon: Target, label: "Market Intel", path: "/competitors" },
  { icon: MessageSquare, label: "AI Support", path: "/support" },
  { icon: ThumbsUp, label: "Feedback", path: "/feedback" },
  { icon: BarChart3, label: "Analytics", path: "/analytics" },
];

const Sidebar = () => {
  const { sidebarExpanded, toggleSidebar } = useUIStore();
  const { logout } = useAuthStore();

  return (
    <aside 
      className={cn(
        "h-screen bg-white border-r border-slate-200 flex flex-col sticky top-0 z-50 transition-all duration-300 ease-in-out",
        sidebarExpanded ? "w-64" : "w-20"
      )}
    >
      {/* Sidebar Toggle */}
      <button 
        onClick={toggleSidebar}
        className="absolute -right-3 top-10 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-sm hover:border-slate-400 transition-all z-50 text-slate-400 hover:text-slate-900"
      >
        {sidebarExpanded ? <ChevronLeft className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
      </button>

      {/* Logo Section */}
      <div className={cn(
        "flex items-center gap-3 px-6 h-20 transition-all duration-300",
        !sidebarExpanded && "justify-center px-0"
      )}>
        <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-white fill-current" />
        </div>
        {sidebarExpanded && (
          <span className="text-lg font-bold tracking-tight text-slate-900 leading-none">
            NEXT<span className="text-slate-500">AURA</span>
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto py-6">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "nav-item",
              isActive && "nav-item-active",
              !sidebarExpanded && "justify-center px-0"
            )}
            title={!sidebarExpanded ? item.label : ""}
          >
            <item.icon className={cn("w-5 h-5 shrink-0", !sidebarExpanded && "mx-auto")} />
            {sidebarExpanded && (
              <span className="truncate">{item.label}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* PRO Badge / Status */}
      {sidebarExpanded && (
        <div className="px-6 mb-6">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">System Status</span>
              <span className="text-[10px] font-black text-emerald-600">Optimal</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
               <div className="h-full bg-emerald-500 rounded-full w-[100%] shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            </div>
          </div>
        </div>
      )}

      {/* Footer Info */}
      <div className="mt-auto p-4 border-t border-slate-100 bg-slate-50/30">
        <NavLink
          to="/settings"
          className={({ isActive }) => cn(
            "nav-item mb-1",
            isActive && "text-slate-900 bg-white shadow-sm border border-slate-200",
            !sidebarExpanded && "justify-center"
          )}
        >
          <Settings className="w-5 h-5 shrink-0" />
          {sidebarExpanded && <span className="truncate">Settings</span>}
        </NavLink>
        <button
          onClick={logout}
          className={cn(
            "nav-item text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors w-full",
            !sidebarExpanded && "justify-center"
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {sidebarExpanded && <span className="truncate">Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
