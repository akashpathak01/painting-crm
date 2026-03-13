import React from "react";
import { Bell, UserPlus, CheckCircle2, PhoneMissed, Briefcase, Clock, ArrowRight } from "lucide-react";
import { cn } from "../../utils/utils";
import { Button } from "../ui/Button";

const notifications = [
  {
    id: 1,
    type: "lead",
    title: "New lead assigned",
    description: "Jonathan Wick for Interior Painting",
    time: "2 mins ago",
    icon: UserPlus,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50"
  },
  {
    id: 2,
    type: "estimate",
    title: "Estimate approved",
    description: "Sarah Johnson approved the deck quote",
    time: "45 mins ago",
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50"
  },
  {
    id: 3,
    type: "call",
    title: "Missed call",
    description: "From +1 (555) 012-3456",
    time: "2h ago",
    icon: PhoneMissed,
    iconColor: "text-rose-600",
    iconBg: "bg-rose-50"
  },
  {
    id: 4,
    type: "job",
    title: "Job update",
    description: "Crew Alpha started the West Side project",
    time: "3h ago",
    icon: Briefcase,
    iconColor: "text-indigo-600",
    iconBg: "bg-indigo-50"
  }
];

const NotificationPanel = ({ className }) => {
  return (
    <div className={cn("w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50", className)}>
      <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
        <h3 className="font-black text-slate-900 tracking-tight">Notifications</h3>
        <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-widest">
          4 New
        </span>
      </div>
      
      <div className="max-h-[400px] overflow-y-auto no-scrollbar">
        {notifications.map((item) => (
          <div 
            key={item.id} 
            className="px-6 py-4 hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-50 last:border-0 group"
          >
            <div className="flex gap-4">
              <div className={cn("w-10 h-10 rounded-xl shrink-0 flex items-center justify-center transition-transform group-hover:scale-110", item.iconBg, item.iconColor)}>
                <item.icon size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                  <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap">{item.time}</span>
                </div>
                <p className="text-xs text-slate-500 font-semibold truncate leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="px-6 py-3 bg-slate-50/50 border-t border-slate-50">
        <Button variant="ghost" className="w-full text-xs font-black text-primary hover:text-primary hover:bg-primary/5 group">
          View All Notifications
          <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};

export default NotificationPanel;
