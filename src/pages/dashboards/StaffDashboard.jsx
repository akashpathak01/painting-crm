import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import { 
  Briefcase, 
  Calendar as CalendarIcon, 
  CheckCircle2, 
  Users, 
  TrendingUp, 
  Clock,
  MapPin,
  AlertCircle,
  ArrowRight,
  Truck,
  Layers,
  Activity,
  Navigation
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/Badge";
import { motion } from "framer-motion";
import { cn } from "../../utils/utils";

import { useNavigate } from "react-router-dom";

const crewPerformanceData = [
  { name: "Crew Alpha", efficiency: 94, jobs: 12 },
  { name: "Crew Bravo", efficiency: 88, jobs: 10 },
  { name: "Crew Charlie", efficiency: 91, jobs: 14 },
  { name: "Crew Delta", efficiency: 85, jobs: 8 },
];

const StaffDashboard = () => {
  const navigate = useNavigate();
  return (

    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Operations Dashboard</h1>
          <p className="text-slate-500 font-semibold mt-1">Hello, Mike. There are 4 jobs starting today across all crews.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="rounded-xl border-slate-200">
            <MapPin size={18} className="mr-2" />
            Live Map
          </Button>
          <Button 
            className="rounded-xl shadow-lg shadow-emerald-600/20 bg-emerald-600 hover:bg-emerald-700"
            onClick={() => navigate("/projects/new")}
          >
            New Project
          </Button>

        </div>
      </div>

      {/* Operations Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="Active Jobs" 
          value="18" 
          trend="up"
          trendValue="12" 
          icon={Briefcase} 
          gradientClass="bg-blue-600"
          animateDelay={0.1}
        />
        <StatCard 
          title="Scheduled Jobs" 
          value="32" 
          trend="up"
          trendValue="8" 
          icon={CalendarIcon} 
          gradientClass="bg-indigo-600"
          animateDelay={0.2}
        />
        <StatCard 
          title="Completed (Mo)" 
          value="45" 
          trend="up"
          trendValue="15" 
          icon={CheckCircle2} 
          gradientClass="bg-emerald-600"
          animateDelay={0.3}
        />
        <StatCard 
          title="Crew Capacity" 
          value="92%" 
          trend="up"
          trendValue="5" 
          icon={Users} 
          gradientClass="bg-rose-600"
          animateDelay={0.4}
        />
        <StatCard 
          title="Profit / Job" 
          value="$1.4k" 
          trend="up"
          trendValue="4" 
          icon={TrendingUp} 
          gradientClass="bg-slate-700"
          animateDelay={0.5}
        />
      </div>

      {/* Operations Grid: Status & Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-premium bg-white/40 backdrop-blur-xl">
           <CardHeader>
             <CardTitle className="text-lg">Job Status Tracker</CardTitle>
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Real-time status mix</p>
           </CardHeader>
           <CardContent className="space-y-6 pb-8">
             {[
               { label: "Scheduled", count: 12, color: "bg-blue-500" },
               { label: "In Progress", count: 8, color: "bg-emerald-500" },
               { label: "Delayed", count: 3, color: "bg-rose-500" },
               { label: "Completed", count: 42, color: "bg-indigo-500" },
             ].map((status, i) => (
               <div key={i} className="space-y-2">
                 <div className="flex justify-between items-center text-xs font-bold text-slate-600">
                   <span>{status.label}</span>
                   <span className="text-slate-900">{status.count}</span>
                 </div>
                 <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                   <div 
                    className={cn("h-full rounded-full", status.color)} 
                    style={{ width: `${(status.count / 65) * 100}%` }} 
                   />
                 </div>
               </div>
             ))}
           </CardContent>
        </Card>

        <Card className="border-none shadow-premium overflow-hidden bg-slate-900 group">

           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-1000" />
           <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
           <CardHeader className="relative z-10">
             <div className="flex justify-between items-start">
               <div>
                 <CardTitle className="text-white">Job Location Map</CardTitle>
                 <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-1 italic">Visualizing 18 active projects</p>
               </div>
               <Button size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-md rounded-xl text-[10px] font-black uppercase tracking-widest">
                 <Navigation size={14} className="mr-2" />
                 Launch GPS
               </Button>
             </div>
           </CardHeader>
           <CardContent className="relative z-10 h-[220px] flex items-end pb-6">
              <div className="flex gap-4">
                <div className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/10 rounded-xl text-white">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Avg. Distance</p>
                  <p className="text-xl font-black italic">4.2 mi</p>
                </div>
                <div className="px-4 py-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/20 rounded-xl text-emerald-400">
                  <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Fuel Eff.</p>
                  <p className="text-xl font-black italic">92%</p>
                </div>
              </div>
           </CardContent>
        </Card>
      </div>

      {/* Production Chart & Active List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Crew Assignment & Capacity</CardTitle>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Real-time team allocation</p>
            </div>
            <Users size={20} className="text-emerald-500" />
          </CardHeader>
          <CardContent className="p-0">
             <div className="grid grid-cols-2 divide-x divide-y divide-slate-100">
               {[
                 { crew: "Crew Alpha", leader: "John", load: 85, color: "text-emerald-500", bg: "bg-emerald-50" },
                 { crew: "Crew Bravo", leader: "Sarah", load: 92, color: "text-blue-500", bg: "bg-blue-50" },
                 { crew: "Crew Charlie", leader: "Mike", load: 45, color: "text-indigo-500", bg: "bg-indigo-50" },
                 { crew: "Crew Delta", leader: "Pam", load: 10, color: "text-rose-500", bg: "bg-rose-50" },
               ].map((item, i) => (
                 <div key={i} className="p-6 hover:bg-white/60 transition-colors cursor-pointer group">
                   <div className="flex justify-between items-start mb-4">
                     <div className="flex gap-3 items-center">
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center font-black", item.bg, item.color)}>
                          {item.crew.split(' ')[1][0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{item.crew}</p>
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead: {item.leader}</p>
                        </div>
                     </div>
                     <Badge variant={item.load > 90 ? 'danger' : item.load > 70 ? 'warning' : 'success'} className="text-[9px]">
                        {item.load}% Load
                     </Badge>
                   </div>
                   <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                     <div className={cn("h-full rounded-full", item.load > 90 ? "bg-rose-500" : "bg-emerald-500")} style={{ width: `${item.load}%` }} />
                   </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>

        <Card className="overflow-hidden border-none shadow-premium bg-white/40 backdrop-blur-xl">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
               <AlertCircle size={20} className="text-rose-500" />
               Attention Required
             </CardTitle>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Jobs with issues or delays</p>
          </CardHeader>
          <CardContent className="h-[350px] overflow-y-auto no-scrollbar pt-2 px-0">
             <div className="divide-y divide-slate-100 px-6">
               {[
                 { job: "Lincoln High Reno", issue: "Material Delay", crew: "Bravo", priority: "High" },
                 { job: "Central Park Ext", issue: "Weather Delay", crew: "Delta", priority: "Med" },
                 { job: "Bayside Condos", issue: "Understaffed", crew: "Alpha", priority: "High" },
                 { job: "Sunset Apartments", issue: "Permit Issue", crew: "Charlie", priority: "Low" },
               ].map((item, i) => (
                 <div key={i} className="py-4 space-y-2">
                   <div className="flex justify-between items-start">
                      <p className="text-sm font-black text-slate-900">{item.job}</p>
                      <Badge variant={item.priority === 'High' ? 'danger' : item.priority === 'Med' ? 'warning' : 'default'} className="text-[9px]">
                        {item.priority}
                      </Badge>
                   </div>
                   <p className="text-xs font-semibold text-slate-500">{item.issue} • {item.crew}</p>
                   <div className="flex gap-2 pt-1">
                      <Button variant="secondary" size="sm" className="h-7 text-[10px] font-black rounded-lg w-full">Order Materials</Button>
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] font-black rounded-lg w-full">Notify Crew</Button>
                   </div>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-premium overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-100">
           <div>
             <CardTitle className="text-lg">Active Jobs Overview</CardTitle>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Real-time production tracking</p>
           </div>
           <Button variant="secondary" size="sm" className="font-bold rounded-xl px-4">See All Jobs</Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[700px]">

              <thead className="bg-slate-50/50">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer & Address</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Crew Assigned</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Timeline</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Progress</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: "John Smith", addr: "123 Victory Blvd", crew: "Crew Alpha", start: "Mar 10", end: "Mar 15", progress: 65, status: "In Progress" },
                  { name: "Sarah Johnson", addr: "456 Skyline Rd", crew: "Crew Bravo", start: "Mar 12", end: "Mar 18", progress: 30, status: "In Progress" },
                  { name: "Global Logistics", addr: "Industrial Park A", crew: "Crew Charlie", start: "Mar 08", end: "Mar 20", progress: 85, status: "In Progress" },
                  { name: "Emily Davis", addr: "789 Willow Ln", crew: "Crew Delta", start: "Mar 14", end: "Mar 16", progress: 10, status: "Starting" },
                ].map((job, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-slate-900">{job.name}</p>
                      <p className="text-xs font-semibold text-slate-500">{job.addr}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-[10px]">
                           {job.crew.split(' ')[1][0]}
                        </div>
                        <span className="text-xs font-bold text-slate-700">{job.crew}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <p className="text-xs font-bold text-slate-700">{job.start} - {job.end}</p>
                       <p className="text-[10px] font-semibold text-slate-500">5 days remaining</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="w-32 space-y-1.5">
                        <div className="flex justify-between text-[10px] font-black text-slate-500">
                          <span>{job.progress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${job.progress}%` }} />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                       <Badge variant={job.status === 'Starting' ? 'info' : 'success'} className="font-black tracking-widest text-[9px] uppercase">
                         {job.status}
                       </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default StaffDashboard;
