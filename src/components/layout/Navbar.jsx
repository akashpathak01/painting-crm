import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cn } from "../../utils/utils";
import NotificationPanel from "./NotificationPanel";
import { Bell, Search, ChevronDown, User, Settings, LogOut, Menu } from "lucide-react";

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getRoleDisplay = () => {
    switch(user?.role) {
      case 'Owner': return 'Business Owner';
      case 'Sales': return 'Sales Representative';
      case 'Staff': return 'Operations Staff';
      default: return 'User';
    }
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 flex h-20 items-center justify-between px-4 md:px-8 bg-white/70 backdrop-blur-xl border-b border-slate-100 transition-all duration-300 ml-0 lg:ml-64">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <button 
          onClick={onMenuClick}
          className="p-2 -ml-2 rounded-lg hover:bg-slate-100 text-slate-600 lg:hidden"
        >
          <Menu size={24} />
        </button>
         {/* Search Section - Hidden on mobile, but better to make it full width if shown */}
      <div className="hidden md:flex flex-1 max-w-xl mx-8">
        <div className="relative group w-full">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400 group-focus-within:text-primary transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full h-11 pl-11 pr-4 bg-slate-100/50 border-none rounded-xl text-sm font-semibold placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 bg-white shadow-sm transition-all"
            placeholder="Quick search (⌘K)"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded border border-slate-200 bg-white text-[10px] font-black text-slate-400 font-mono tracking-tighter">
              ⌘ K
            </kbd>
          </div>
        </div>
      </div>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsProfileOpen(false);
            }}
            className={cn(
              "relative p-2.5 rounded-xl transition-all duration-200 group",
              isNotificationsOpen ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-slate-100 text-slate-600"
            )}
          >
            <Bell size={22} className={cn("transition-transform group-hover:rotate-12", isNotificationsOpen ? "text-white" : "group-hover:text-primary")} />
            <span className={cn(
              "absolute top-2 right-2 w-2.5 h-2.5 rounded-full border-2 border-white animate-pulse",
              isNotificationsOpen ? "bg-white" : "bg-rose-500"
            )} />
          </button>

          {isNotificationsOpen && (
            <NotificationPanel className="absolute right-0 top-full mt-4 transform origin-top-right animate-in fade-in zoom-in duration-200" />
          )}
        </div>

        {/* User Profile */}
        <div className="relative flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-slate-900 leading-tight">
              {user?.role === 'Owner' ? 'Alex Thompson' : user?.role === 'Sales' ? 'Sarah Vance' : 'Mike Ross'}
            </p>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none mt-1">{getRoleDisplay()}</p>
          </div>
          
          <button 
            onClick={() => {
              setIsProfileOpen(!isProfileOpen);
              setIsNotificationsOpen(false);
            }}
            className={cn(
              "flex items-center gap-2 p-1 rounded-xl transition-all duration-200",
              isProfileOpen ? "bg-slate-100" : "hover:bg-slate-50"
            )}
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center text-white font-black shadow-lg shadow-primary/20">
                {user?.role === 'Owner' ? 'AT' : user?.role === 'Sales' ? 'SV' : 'MR'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
            </div>
            <ChevronDown size={16} className={cn("text-slate-400 transition-transform duration-200", isProfileOpen && "rotate-180")} />
          </button>

          {/* Profile Dropdown */}
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-4 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 overflow-hidden animate-in fade-in zoom-in duration-200 origin-top-right">
              <div className="px-4 py-3 border-b border-slate-50 mb-1">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Account</p>
                <p className="text-sm font-bold text-slate-900 truncate">{user?.email}</p>
              </div>
              
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                <User size={18} className="text-slate-400" />
                Profile Settings
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors">
                <Settings size={18} className="text-slate-400" />
                Organization
              </button>
              
              <div className="my-1 border-t border-slate-50" />
              
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-black text-rose-600 hover:bg-rose-50 transition-colors"
              >
                <LogOut size={18} />
                Logout Session
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
