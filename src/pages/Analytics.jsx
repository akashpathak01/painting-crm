import React, { useState } from "react";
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
  Award,
  Loader2,
  PieChart as PieChartIcon
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../utils/utils";

const salesPerformanceData = [
  { month: "Jan", revenue: 42000, target: 40000, margin: 32 },
  { month: "Feb", revenue: 55000, target: 45000, margin: 35 },
  { month: "Mar", revenue: 48000, target: 50000, margin: 30 },
  { month: "Apr", revenue: 72000, target: 55000, margin: 38 },
  { month: "May", revenue: 61000, target: 60000, margin: 34 },
  { month: "Jun", revenue: 85000, target: 65000, margin: 40 },
];

const leadSourceData = [
  { name: "Google", value: 45, color: "#2563eb" },
  { name: "Referral", value: 25, color: "#8b5cf6" },
  { name: "Social Media", value: 15, color: "#ec4899" },
  { name: "Other", value: 15, color: "#64748b" },
];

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
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    
    // Simulate report generation delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create mock CSV content
    const csvContent = 
      "Month,Revenue,Target,Margin\n" + 
      salesPerformanceData.map(d => `${d.month},${d.revenue},${d.target},${d.margin}%`).join("\n");
    
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PaintCRM_Report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    setIsGenerating(false);
  };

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
          <Button 
            onClick={handleGenerateReport}
            disabled={isGenerating}
            className="h-11 rounded-xl shadow-lg shadow-primary/20 font-bold px-6 min-w-[180px]"
          >
            {isGenerating ? (
              <>
                <Loader2 size={18} className="mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Download size={18} className="mr-2" />
                Generate Report
              </>
            )}
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Total Revenue", value: "$324.5k", trend: "+12.4%", icon: <DollarSign size={20} />, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Conversion Rate", value: "38.6%", trend: "+5.2%", icon: <Target size={20} />, color: "text-indigo-600", bg: "bg-indigo-50" },
          { label: "Lead Source Report", value: "Google (45%)", trend: "+2.1%", icon: <PieChartIcon size={20} />, color: "text-emerald-600", bg: "bg-emerald-50" },
          { label: "Sales Pipeline Value", value: "$1.2M", trend: "+18%", icon: <TrendingUp size={20} />, color: "text-rose-600", bg: "bg-rose-50" },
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

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Monthly Revenue */}
        <Card className="lg:col-span-2 border-none shadow-premium overflow-hidden bg-white/60 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
               <CardTitle className="text-lg font-black text-slate-900 italic">Monthly Revenue</CardTitle>
               <CardDescription className="text-xs font-bold text-slate-400">Revenue actuals vs growth targets</CardDescription>
            </div>
            <div className="flex gap-2">
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-primary" /><span className="text-[10px] font-black uppercase text-slate-400">Revenue</span></div>
               <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /><span className="text-[10px] font-black uppercase text-slate-400">Target</span></div>
            </div>
          </CardHeader>
          <CardContent className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} 
                  tickFormatter={(val) => `$${val/1000}k`}
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="revenue" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={40} />
                <Bar dataKey="target" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Lead Source Distribution */}
        <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl overflow-hidden">
           <CardHeader>
              <CardTitle className="text-lg font-black text-slate-900 italic">Lead Source</CardTitle>
              <CardDescription className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lead distribution by source</CardDescription>
           </CardHeader>
           <CardContent className="h-[300px] flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                 <Pie
                    data={leadSourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {leadSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
               </PieChart>
             </ResponsiveContainer>
           </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default Analytics;

