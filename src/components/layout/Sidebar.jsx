import React, { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  KanbanSquare, 
  FileText, 
  Briefcase, 
  Phone, 
  Mail, 
  Calendar, 
  BarChart3, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Paintbrush,
  MessageSquare,
  StickyNote,
  UserPlus
} from "lucide-react";
import { cn } from "../../utils/utils";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion } from "framer-motion";

const Sidebar = ({ isMobileOpen, setIsMobileOpen }) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const allMenuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/", roles: ["Owner", "Sales", "Staff"] },
    { icon: Users, label: "Leads", path: "/leads", roles: ["Owner"] },
    { icon: Users, label: "My Leads", path: "/leads", roles: ["Sales"] }, 
    { icon: KanbanSquare, label: "Pipeline", path: "/pipeline", roles: ["Owner", "Sales"] },
    { icon: FileText, label: "Estimates", path: "/estimates", roles: ["Owner", "Sales"] },
    { icon: Briefcase, label: "Projects", path: "/projects", roles: ["Owner", "Staff"] },
    { icon: Phone, label: "Calls", path: "/communication", roles: ["Owner", "Sales"] },
    { icon: MessageSquare, label: "SMS", path: "/communication?type=sms", roles: ["Sales"] },
    { icon: Mail, label: "Marketing", path: "/marketing", roles: ["Owner"] },
    { icon: StickyNote, label: "Notes", path: "/notes", roles: ["Sales"] },
    { icon: BarChart3, label: "Analytics", path: "/analytics", roles: ["Owner"] },
    { icon: BarChart3, label: "Reports", path: "/analytics", roles: ["Staff"] },
    { icon: UserPlus, label: "Team", path: "/team", roles: ["Owner"] },
    { icon: Calendar, label: "Calendar", path: "/calendar", roles: ["Owner", "Sales", "Staff"] },
    { icon: Settings, label: "Settings", path: "/settings", roles: ["Owner"] },
  ];

  const filteredMenuItems = allMenuItems.filter(item => item.roles.includes(user?.role));

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 z-50 h-screen bg-slate-900 text-slate-300 transition-all duration-300 flex flex-col border-r border-slate-800 shadow-2xl",
        collapsed ? "w-20" : "w-64",
        isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}
    >
      {/* Logo Section */}
      <div className="flex h-20 items-center px-6 gap-4 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/30">
          <Paintbrush size={22} className="text-white" />
        </div>
        {!collapsed && (
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-black text-white tracking-tight"
          >
            Paint<span className="text-primary">CRM</span>
          </motion.span>
        )}
      </div>

      {/* Toggle Button */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-24 z-50 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/20 hover:scale-110 transition-transform"
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      {/* Menu Items */}
      <nav className="flex-1 space-y-1 px-4 py-8 overflow-y-auto no-scrollbar">
        {filteredMenuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                "group flex items-center gap-4 rounded-xl px-4 py-3.5 transition-all duration-200",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/25 font-bold" 
                  : "hover:bg-slate-800/60 hover:text-white"
              )}
            >
              <item.icon size={isActive ? 22 : 20} className={cn(isActive ? "text-white" : "text-slate-500 group-hover:text-primary transition-colors")} />
              {!collapsed && (
                <span className="text-sm tracking-wide">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile Brief */}
      {!collapsed && (
        <div className="p-4 mx-4 mb-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-500 text-[10px] font-black tracking-widest uppercase">
              Pro
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Plan: Premium</p>
              <p className="text-xs font-black text-white">Usage: 85%</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full w-[85%] bg-emerald-500 rounded-full" />
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
