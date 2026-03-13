import React from "react";
import StatCard from "../components/ui/StatCard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { 
  Users, 
  FileCheck, 
  Clock, 
  DollarSign, 
  PhoneCall, 
  Plus, 
  Phone, 
  FilePlus, 
  MessageSquare,
  ArrowUpRight,
  MoreVertical
} from "lucide-react";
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
import { motion } from "framer-motion";

const pipelineData = [
  { stage: "New Lead", value: 125000 },
  { stage: "Contacted", value: 85000 },
  { stage: "Estimate", value: 210000 },
  { stage: "Negotiation", value: 145000 },
  { stage: "Won", value: 320000 },
];

const revenueData = [
  { name: "Jan", revenue: 45000 },
  { name: "Feb", revenue: 52000 },
  { name: "Mar", revenue: 48000 },
  { name: "Apr", revenue: 61000 },
  { name: "May", revenue: 55000 },
  { name: "Jun", revenue: 67000 },
];

const leadSourceData = [
  { name: "Google", value: 400 },
  { name: "Facebook", value: 300 },
  { name: "Referral", value: 300 },
  { name: "Outdoors", value: 200 },
];

const COLORS = ["#2563eb", "#4f46e5", "#06b6d4", "#f59e0b"];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Overview</h1>
          <p className="text-slate-500 font-semibold mt-1">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="rounded-xl border-none shadow-sm h-11">
            Download Report
          </Button>
          <Button className="rounded-xl h-11 shadow-primary/30">
            <Plus size={18} className="mr-2" />
            Quick Action
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard 
          title="New Leads Today" 
          value="24" 
          trend="up" 
          trendValue="12" 
          icon={Users} 
          gradientClass="bg-blue-500"
          animateDelay={0.1}
        />
        <StatCard 
          title="Active Estimates" 
          value="48" 
          trend="up" 
          trendValue="8" 
          icon={FileCheck} 
          gradientClass="bg-indigo-500"
          animateDelay={0.2}
        />
        <StatCard 
          title="Jobs in Progress" 
          value="15" 
          trend="down" 
          trendValue="3" 
          icon={Clock} 
          gradientClass="bg-cyan-500"
          animateDelay={0.3}
        />
        <StatCard 
          title="Revenue Pipeline" 
          value="$824k" 
          trend="up" 
          trendValue="24" 
          icon={DollarSign} 
          gradientClass="bg-emerald-500"
          animateDelay={0.4}
        />
        <StatCard 
          title="Calls Today" 
          value="132" 
          trend="up" 
          trendValue="15" 
          icon={PhoneCall} 
          gradientClass="bg-orange-500"
          animateDelay={0.5}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="md:col-span-2 shadow-sm border-none">

          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <div>
              <CardTitle>Sales Pipeline Value</CardTitle>
              <CardDescription>Estimated value across all active stages</CardDescription>
            </div>
            <Button variant="ghost" size="icon" className="rounded-xl">
              <MoreVertical size={20} className="text-slate-400" />
            </Button>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="stage" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="value" 
                  fill="#2563eb" 
                  radius={[8, 8, 0, 0]} 
                  barSize={45}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-none">
          <CardHeader className="pb-8">
            <CardTitle>Lead Sources</CardTitle>
            <CardDescription>Distribution of leads by channel</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={leadSourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {leadSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4 mt-4">
              {leadSourceData.map((item, index) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                  <span className="text-xs font-bold text-slate-600">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="md:col-span-2 lg:col-span-1 space-y-6">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">

            <Button variant="secondary" className="flex-col h-28 gap-3 border-none shadow-sm hover:shadow-md transition-all">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <Plus size={22} />
              </div>
              <span className="text-xs font-bold">Add Lead</span>
            </Button>
            <Button variant="secondary" className="flex-col h-28 gap-3 border-none shadow-sm hover:shadow-md transition-all">
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                <FilePlus size={22} />
              </div>
              <span className="text-xs font-bold">Estimate</span>
            </Button>
            <Button variant="secondary" className="flex-col h-28 gap-3 border-none shadow-sm hover:shadow-md transition-all">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                <Phone size={22} />
              </div>
              <span className="text-xs font-bold">Call Lead</span>
            </Button>
            <Button variant="secondary" className="flex-col h-28 gap-3 border-none shadow-sm hover:shadow-md transition-all">
              <div className="p-2.5 bg-cyan-50 text-cyan-600 rounded-xl">
                <MessageSquare size={22} />
              </div>
              <span className="text-xs font-bold">Send SMS</span>
            </Button>
          </div>
        </div>

        <Card className="lg:col-span-3 shadow-sm border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-8">
            <div>
              <CardTitle>Monthly Revenue</CardTitle>
              <CardDescription>Growth over the last 6 months</CardDescription>
            </div>
            <div className="flex items-center gap-1 text-emerald-600 font-bold bg-emerald-50 px-3 py-1.5 rounded-xl text-sm leading-none">
              <ArrowUpRight size={16} />
              +24% vs last year
            </div>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#64748b", fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#2563eb" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: "#2563eb", strokeWidth: 2, stroke: "#fff" }}
                  activeDot={{ r: 8, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
