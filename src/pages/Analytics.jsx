import React from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, ComposedChart, Legend
} from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { 
  Download, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Activity,
  Award
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { motion } from "framer-motion";
import { cn } from "../utils/utils";

const salesPerformanceData = [
  { month: "Jan", revenue: 42000, target: 40000, margin: 32 },
  { month: "Feb", revenue: 55000, target: 45000, margin: 35 },
  { month: "Mar", revenue: 48000, target: 50000, margin: 30 },
  { month: "Apr", revenue: 72000, target: 55000, margin: 38 },
  { month: "May", revenue: 61000, target: 60000, margin: 34 },
  { month: "Jun", revenue: 85000, target: 65000, margin: 40 },
];

const sourceEfficiency = [
  { source: "Google Ads", leads: 45, conversion: 28, roi: "5.2x" },
  { source: "Facebook", leads: 32, conversion: 22, roi: "4.1x" },
  { source: "Referrals", leads: 15, conversion: 45, roi: "8.4x" },
  { source: "Organic", leads: 22, conversion: 18, roi: "2.5x" },
];

const COLORS = ["#2563eb", "#4f46e5", "#06b6d4", "#10b981"];

const containerVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 }
};

const Analytics = () => {
  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      variants={containerVariants}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Business Intelligence</h1>
          <p className="text-slate-500 font-semibold mt-1">Real-time performance auditing and growth metrics.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="h-11 rounded-xl font-bold bg-white border-slate-200">
             <Filter size={18} className="mr-2" />
             Custom Filter
          </Button>
          <Button className="h-11 rounded-xl shadow-lg shadow-primary/20 font-bold px-6">
            <Download size={18} className="mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Revenue", value: "$324.5k", trend: "+12.4%", icon: <DollarSign size={20} />, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Active Customers", value: "1,284", trend: "+8.2%", icon: <Users size={20} />, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Avg. Profit Margin", value: "34.2%", trend: "+2.1%", icon: <Activity size={20} />, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Lead Win Rate", value: "28.4%", trend: "-1.4%", icon: <Target size={20} />, color: "text-rose-600", bg: "bg-rose-50" },
        ].map((stat, i) => (
          <motion.div key={i} variants={itemVariants}>
            <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl group hover:scale-[1.02] transition-transform">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("p-3 rounded-2xl shadow-sm italic font-black transition-colors", stat.bg, stat.color)}>
                    {stat.icon}
                  </div>
                  <Badge className={cn(
                    "font-black tracking-widest text-[10px] uppercase border-none",
                    stat.trend.startsWith('+') ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"
                  )}>
                    {stat.trend}
                  </Badge>
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{stat.label}</p>
                <h2 className="text-3xl font-black text-slate-900 mt-1">{stat.value}</h2>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue & Margin Deep Dive */}
        <Card className="lg:col-span-2 border-none shadow-premium overflow-hidden bg-white/60 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
               <CardTitle className="text-lg font-black text-slate-900 italic">Revenue & Profit Scaling</CardTitle>
               <CardDescription className="text-xs font-bold text-slate-400">Monthly breakdown of gross revenue vs profit margin %</CardDescription>
            </div>
            <div className="flex gap-2">
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary" /><span className="text-[10px] font-black uppercase text-slate-400">Revenue</span></div>
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /><span className="text-[10px] font-black uppercase text-slate-400">Margin</span></div>
            </div>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={salesPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} 
                />
                <YAxis 
                  yAxisId="left"
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} 
                  tickFormatter={(val) => `$${val/1000}k`}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#10b981' }}
                  tickFormatter={(val) => `${val}%`}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar yAxisId="left" dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={40} />
                <Line yAxisId="right" type="monotone" dataKey="margin" stroke="#10b981" strokeWidth={4} dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Channel Efficiency List */}
        <Card className="border-none shadow-premium bg-slate-900 text-white overflow-hidden relative">
           <CardHeader>
              <CardTitle className="text-lg font-black text-white italic">Source Performance</CardTitle>
              <CardDescription className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lead acquisition efficiency</CardDescription>
           </CardHeader>
           <CardContent className="space-y-8 pt-4">
              {sourceEfficiency.map((item, i) => (
                <div key={i} className="space-y-2">
                   <div className="flex justify-between items-center px-1">
                      <div className="flex items-center gap-2">
                         <div className={cn("w-1.5 h-1.5 rounded-full", i === 0 ? "bg-blue-400" : i === 1 ? "bg-indigo-400" : "bg-emerald-400")} />
                         <span className="text-xs font-black uppercase tracking-tight">{item.source}</span>
                      </div>
                      <span className="text-[10px] font-black italic bg-white/10 px-2 py-0.5 rounded-lg">{item.roi} ROI</span>
                   </div>
                   <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.conversion}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1 }}
                        className={cn(
                          "h-full rounded-full",
                          i === 0 ? "bg-blue-500" : i === 1 ? "bg-indigo-500" : "bg-emerald-500"
                        )} 
                      />
                   </div>
                   <div className="flex justify-between text-[8px] font-bold text-slate-500 uppercase tracking-widest">
                      <span>{item.leads} New Leads</span>
                      <span>{item.conversion}% Win Rate</span>
                   </div>
                </div>
              ))}
           </CardContent>
           <Award className="absolute -bottom-6 -left-6 opacity-10 text-white" size={140} />
        </Card>
      </div>
      
      {/* Bottom Insights Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
            <CardHeader>
               <CardTitle className="text-sm font-black text-slate-900 uppercase tracking-widest italic flex items-center gap-3">
                  <TrendingUp size={18} className="text-emerald-500" />
                  Growth Insights
               </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-4 bg-emerald-50/50 border border-emerald-100/50 rounded-2xl">
                  <p className="text-xs font-bold text-emerald-800 leading-relaxed">
                    <span className="font-black">PRO TIP:</span> Referral leads are converting at 45%, which is 2x higher than paid ads. Incentivize referral programs next month.
                  </p>
               </div>
               <div className="p-4 bg-blue-50/50 border border-blue-100/50 rounded-2xl">
                  <p className="text-xs font-bold text-blue-800 leading-relaxed">
                    <span className="font-black">FORECAST:</span> Current growth trajectory suggests a record-breaking Q2 with projected revenue of $420k.
                  </p>
               </div>
            </CardContent>
         </Card>
         
         <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-xl shadow-blue-200 mb-4">
               <Download size={32} />
            </div>
            <h3 className="text-xl font-black text-slate-900">Advanced Business Audit</h3>
            <p className="text-sm font-semibold text-slate-500 mt-2 max-w-[300px]">Generate a comprehensive 40-page PDF audit of your operations for investors or stakeholders.</p>
            <Button className="mt-6 rounded-xl font-black text-xs uppercase tracking-widest px-8">Export Full Audit</Button>
         </Card>
      </div>
    </motion.div>
  );
};

export default Analytics;
