import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { 
  Users, 
  FileText, 
  CheckCircle2, 
  TrendingUp, 
  Phone, 
  ArrowUpRight,
  Calendar as CalendarIcon,
  Clock,
  MessageSquare,
  ArrowRight,
  Target,
  BarChart3,
  Search,
  UserPlus,
  Briefcase
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../../utils/utils";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { Button } from "../../components/ui/Button";

const pipelineData = [
  { name: "New Leads", value: 125000 },
  { name: "Contacted", value: 88000 },
  { name: "Site Visit", value: 145000 },
  { name: "Estimate Sent", value: 210000 },
  { name: "Won", value: 450000 },
];

const revenueData = [
  { month: "Jan", revenue: 45000, target: 40000 },
  { month: "Feb", revenue: 52000, target: 40000 },
  { month: "Mar", revenue: 48000, target: 45000 },
  { month: "Apr", revenue: 61000, target: 45000 },
  { month: "May", revenue: 55000, target: 50000 },
  { month: "Jun", revenue: 67000, target: 50000 },
];

const leadSourceData = [
  { name: "Google", value: 45, color: "#2563eb" },
  { name: "Referral", value: 25, color: "#8b5cf6" },
  { name: "Social Media", value: 15, color: "#ec4899" },
  { name: "Other", value: 15, color: "#64748b" },
];

const OwnerDashboard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Owner Dashboard</h1>
          <p className="text-slate-500 font-semibold mt-1">Good morning, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="rounded-xl border-slate-200">
            <CalendarIcon size={18} className="mr-2" />
            March 2024
          </Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="New Leads Today" 
          value="12" 
          trend="up"
          trendValue="25" 
          icon={Users} 
          gradientClass="bg-blue-600"
          animateDelay={0.1}
        />
        <StatCard 
          title="Active Estimates" 
          value="48" 
          trend="up"
          trendValue="12" 
          icon={FileText} 
          gradientClass="bg-indigo-600"
          animateDelay={0.2}
        />
        <StatCard 
          title="Jobs In Progress" 
          value="24" 
          trend="down"
          trendValue="8" 
          icon={CheckCircle2} 
          gradientClass="bg-emerald-600"
          animateDelay={0.3}
        />
        <StatCard 
          title="Revenue Pipeline" 
          value="$1.2M" 
          trend="up"
          trendValue="18" 
          icon={TrendingUp} 
          gradientClass="bg-rose-600"
          animateDelay={0.4}
        />
        <StatCard 
          title="Calls Today" 
          value="34" 
          trend="up"
          trendValue="15" 
          icon={Phone} 
          gradientClass="bg-slate-700"
          animateDelay={0.5}
        />
      </div>

      {/* Conversion Statistics & Monthly Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl flex flex-col justify-between">
           <CardHeader>
             <CardTitle>Conversion Stats</CardTitle>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Overall performance</p>
           </CardHeader>
           <CardContent className="space-y-6 pb-8">
             <div className="flex justify-between items-end border-b border-slate-100 pb-4">
               <div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Leads</p>
                 <p className="text-2xl font-black text-slate-900">1,248</p>
               </div>
               <div className="text-right">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Won / Lost</p>
                 <p className="text-sm font-bold text-slate-600">482 / 156</p>
               </div>
             </div>
             
             <div className="relative h-24 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-black text-primary italic">38.6%</p>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Conv. Rate</p>
                </div>
                <div className="absolute inset-0 opacity-10">
                  <BarChart3 size={80} className="w-full h-full text-primary" />
                </div>
             </div>

             <div className="space-y-3 pt-2">
               <div className="flex justify-between text-xs font-bold text-slate-600">
                 <span>Avg. Lead Response</span>
                 <span className="text-primary font-black">12 mins</span>
               </div>
               <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                 <div className="h-full bg-primary rounded-full" style={{ width: '85%' }} />
               </div>
             </div>
           </CardContent>
        </Card>

        <Card className="lg:col-span-3 overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Monthly Revenue Chart</CardTitle>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Actual vs Target tracking</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Revenue</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 bg-slate-200 rounded-full" />
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Target</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={4} dot={{ fill: '#2563eb', strokeWidth: 2, r: 6, stroke: '#fff' }} />
                <Line type="monotone" dataKey="target" stroke="#e2e8f0" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="md:col-span-2 overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Sales Pipeline Value</CardTitle>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Deal stages distribution</p>
            </div>
            <TrendingUp size={20} className="text-primary" />
          </CardHeader>
          <CardContent className="h-[350px] pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Bar 
                  dataKey="value" 
                  fill="#2563eb" 
                  radius={[8, 8, 0, 0]} 
                  barSize={50}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader>
            <CardTitle>Lead Source Report</CardTitle>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Where leads come from</p>
          </CardHeader>
          <CardContent className="h-[350px] flex flex-col items-center justify-center pt-0">
            <ResponsiveContainer width="100%" height="70%">
              <PieChart>
                <Pie
                  data={leadSourceData}
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {leadSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 w-full mt-6">
              {leadSourceData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold text-slate-600">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-premium overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-lg">Recent Activity</CardTitle>
             <div className="flex gap-2">
               <Button variant="secondary" size="sm" className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest">All</Button>
               <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400">Leads</Button>
               <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-400">Jobs</Button>
             </div>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-slate-100">
               {[
                 { name: "Jonathan Wick", type: "Lead", action: "Assigned to Sarah", time: "2h ago", icon: UserPlus, color: "text-blue-600", bg: "bg-blue-50" },
                 { name: "Sarah Johnson", type: "Estimate", action: "Approved ($4,850)", time: "4h ago", icon: FileText, color: "text-emerald-600", bg: "bg-emerald-50" },
                 { name: "Michael Scott", type: "Call", action: "Missed - Call back", time: "6h ago", icon: Phone, color: "text-rose-600", bg: "bg-rose-50" },
                 { name: "West Side Condos", type: "Job", action: "Crew Alpha started", time: "8h ago", icon: Briefcase, color: "text-indigo-600", bg: "bg-indigo-50" },
               ].map((act, i) => (
                 <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm", act.bg, act.color)}>
                         <act.icon size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">{act.name}</p>
                        <p className="text-xs font-semibold text-slate-500">{act.type} • {act.action}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{act.time}</p>
                    </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-premium overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
             <CardTitle className="text-lg">Upcoming Schedule</CardTitle>
             <Button variant="secondary" size="sm" className="font-bold rounded-xl px-4 text-xs">Calendar View</Button>
          </CardHeader>
          <CardContent className="p-0">
             <div className="divide-y divide-slate-100">
               {[
                 { title: "Site Visit: Thompson House", time: "Today, 2:00 PM", type: "Site Visit", label: "Needs Quote", priority: "High" },
                 { title: "Job Start: West Side Reno", time: "Tomorrow, 8:00 AM", type: "Project", label: "Crew Alpha", priority: "Med" },
                 { title: "Estimate Follow-up: Blue Ridge", time: "Mar 15, 11:30 AM", type: "Estimate", label: "Follow-up", priority: "Low" },
                 { title: "Color Consultation: Oak St", time: "Mar 16, 1:00 PM", type: "Meeting", label: "New Client", priority: "Med" },
               ].map((event, i) => (
                 <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex flex-col items-center justify-center">
                         <Clock size={16} />
                         <span className="text-[8px] font-black uppercase mt-0.5">Mar</span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-primary transition-colors">{event.title}</p>
                        <p className="text-xs font-semibold text-slate-500">{event.time} • {event.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className={cn(
                         "px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-widest",
                         event.priority === 'High' ? "bg-rose-100 text-rose-600" : event.priority === 'Med' ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
                       )}>
                         {event.label}
                       </span>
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

export default OwnerDashboard;
