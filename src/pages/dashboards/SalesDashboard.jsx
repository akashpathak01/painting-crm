import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { 
  Users, 
  Phone, 
  FileText, 
  Trophy, 
  TrendingUp, 
  Target,
  BarChart3,
  Calendar as CalendarIcon,
  MessageSquare,
  ArrowRight,
  Clock,
  CheckCircle2
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { Button } from "../../components/ui/Button";
import { motion } from "framer-motion";
import { cn } from "../../utils/utils";

const salesPerformanceData = [
  { day: "Mon", won: 1200, lost: 400 },
  { day: "Tue", won: 2100, lost: 800 },
  { day: "Wed", won: 1800, lost: 600 },
  { day: "Thu", won: 3200, lost: 900 },
  { day: "Fri", won: 2500, lost: 500 },
  { day: "Sat", won: 4100, lost: 1200 },
];

const conversionData = [
  { stage: "New Lead", count: 120, fill: "#2563eb" },
  { stage: "Contacted", count: 85, fill: "#3b82f6" },
  { stage: "Site Visit", count: 62, fill: "#60a5fa" },
  { stage: "Estimate", count: 45, fill: "#93c5fd" },
  { stage: "Won", count: 28, fill: "#10b981" },
];

const SalesDashboard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Sales Dashboard</h1>
          <p className="text-slate-500 font-semibold mt-1">Hello, Sarah. You're $4,200 away from your monthly target!</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="rounded-xl border-slate-200">
            <CalendarIcon size={18} className="mr-2" />
            Targets & Quotas
          </Button>
          <Button className="rounded-xl shadow-lg shadow-blue-600/20 bg-blue-600 hover:bg-blue-700">
            Add New Lead
          </Button>
        </div>
      </div>

      {/* Sales Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="My Leads Today" 
          value="8" 
          trend="up"
          trendValue="25" 
          icon={Users} 
          gradientClass="bg-blue-600"
          animateDelay={0.1}
        />
        <StatCard 
          title="Calls Today" 
          value="22" 
          trend="up"
          trendValue="15" 
          icon={Phone} 
          gradientClass="bg-indigo-600"
          animateDelay={0.2}
        />
        <StatCard 
          title="Estimates Sent" 
          value="14" 
          trend="up"
          trendValue="10" 
          icon={FileText} 
          gradientClass="bg-emerald-600"
          animateDelay={0.3}
        />
        <StatCard 
          title="Deals Won" 
          value="6" 
          trend="up"
          trendValue="12" 
          icon={Trophy} 
          gradientClass="bg-orange-500"
          animateDelay={0.4}
        />
        <StatCard 
          title="Revenue Closed" 
          value="$28.5k" 
          trend="up"
          trendValue="18" 
          icon={TrendingUp} 
          gradientClass="bg-rose-600"
          animateDelay={0.5}
        />
      </div>

      {/* Follow-Up & Performance Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 border-none shadow-premium bg-white/40 backdrop-blur-xl">
           <CardHeader>
             <CardTitle className="text-lg">Follow-Up Tasks</CardTitle>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Due today</p>
           </CardHeader>
           <CardContent className="space-y-4 pb-6">
             {[
               { task: "Call Michael S.", sub: "Discuss Kitchen Quote", color: "text-blue-600", bg: "bg-blue-50", icon: Phone },
               { task: "Meeting w/ Jim", sub: "Site Visit scheduled", color: "text-indigo-600", bg: "bg-indigo-50", icon: CalendarIcon },
               { task: "Follow up Pam", sub: "Email interior proposal", color: "text-emerald-600", bg: "bg-emerald-50", icon: MessageSquare },
             ].map((item, i) => (
               <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/60 transition-colors cursor-pointer group">
                 <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0", item.bg, item.color)}>
                   <item.icon size={16} />
                 </div>
                 <div className="min-w-0">
                   <p className="text-sm font-bold text-slate-900 truncate">{item.task}</p>
                   <p className="text-[10px] font-semibold text-slate-500 truncate">{item.sub}</p>
                 </div>
               </div>
             ))}
             <Button variant="secondary" className="w-full text-[10px] font-black uppercase tracking-widest h-10 rounded-xl">
               Add Task
             </Button>
           </CardContent>
        </Card>

        <Card className="lg:col-span-3 overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Sales Performance</CardTitle>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Daily deals won value trend</p>
            </div>
            <Target size={20} className="text-primary" />
          </CardHeader>
          <CardContent className="h-[300px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesPerformanceData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="won" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorWon)" />
                <Area type="monotone" dataKey="lost" stroke="#cbd5e1" strokeWidth={2} strokeDasharray="5 5" fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Chart */}
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Sales Performance</CardTitle>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Daily value of deals won vs lost</p>
            </div>
            <Target size={20} className="text-primary" />
          </CardHeader>
          <CardContent className="h-[350px] pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesPerformanceData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorWon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="won" 
                  stroke="#2563eb" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorWon)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="lost" 
                  stroke="#cbd5e1" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="transparent" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Conversion Funnel */}
        <Card className="overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Conversion Rate</CardTitle>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Lead to won job funnel</p>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
             <div className="space-y-6">
               {conversionData.map((item, i) => (
                 <div key={item.stage} className="space-y-1.5">
                   <div className="flex justify-between items-end">
                     <span className="text-xs font-bold text-slate-600">{item.stage}</span>
                     <span className="text-sm font-black text-slate-900">{item.count}</span>
                   </div>
                   <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div 
                      className="h-full rounded-full transition-all duration-1000" 
                      style={{ 
                        width: `${(item.count / conversionData[0].count) * 100}%`,
                        backgroundColor: item.fill
                      }} 
                     />
                   </div>
                 </div>
               ))}
               <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                 <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global conversion</p>
                   <p className="text-2xl font-black text-emerald-500">23.3%</p>
                 </div>
                 <div className="text-right">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg. Deal Value</p>
                   <p className="text-2xl font-black text-slate-900">$4,850</p>
                 </div>
               </div>
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-premium overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-lg">Recent Sales Activity</CardTitle>
             <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest">All Logs</Button>
                <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400">Notes</Button>
             </div>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-slate-100">
               {[
                 { action: "Last Call", target: "Michael Scott", time: "15 mins ago", type: "Call", result: "Hot Lead", color: "text-indigo-600", bg: "bg-indigo-50", priority: "Hot" },
                 { action: "Last SMS", target: "Pam Beesly", time: "1h ago", type: "SMS", result: "Sent Pricing", color: "text-blue-600", bg: "bg-blue-50", priority: "Warm" },
                 { action: "Last Note", target: "Jim Halpert", time: "3h ago", type: "Note", result: "Thinking about blue", color: "text-emerald-600", bg: "bg-emerald-50", priority: "Cold" },
               ].map((act, i) => (
                 <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm", act.bg, act.color)}>
                         {act.type === 'Call' ? <Phone size={18} /> : act.type === 'SMS' ? <MessageSquare size={18} /> : <FileText size={18} />}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 flex items-center gap-2">
                          {act.action}
                          <ArrowRight size={12} className="text-slate-300" />
                          <span className="text-primary">{act.target}</span>
                        </p>
                        <p className="text-xs font-semibold text-slate-500">{act.result} • {act.time}</p>
                      </div>
                    </div>
                    <div>
                      <span className={cn(
                        "px-2 py-0.5 rounded-md text-[9px] font-black tracking-widest uppercase",
                        act.priority === 'Hot' ? "bg-rose-100 text-rose-600" : act.priority === 'Warm' ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-500"
                      )}>
                        {act.priority}
                      </span>
                    </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-premium overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-lg">Lead Pipeline Priority</CardTitle>
             <Button variant="ghost" size="sm" className="text-primary font-bold text-xs">Manage Kanban</Button>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-slate-100">
               {[
                 { title: "Thompson Residence", status: "Hot", time: "Site Visit Today", value: "$4,200", color: "text-rose-600" },
                 { title: "Smith Family Deck", status: "Warm", time: "Follow-up Tomorrow", value: "$1,850", color: "text-amber-600" },
                 { title: "West End Project", status: "Warm", time: "Site Visit Tomorrow", value: "$12,500", color: "text-amber-600" },
                 { title: "Oak St Interior", status: "Cold", time: "Email Sent", value: "$3,100", color: "text-slate-500" },
               ].map((item, i) => (
                 <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center font-black text-xs">
                         {item.title.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">{item.title}</p>
                        <p className="text-xs font-semibold text-slate-500">{item.time} • <span className="text-emerald-600">{item.value}</span></p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className={cn(
                         "px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest",
                         item.status === 'Hot' ? "bg-rose-100 text-rose-600" : item.status === 'Warm' ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-500"
                       )}>{item.status}</span>
                    </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default SalesDashboard;
