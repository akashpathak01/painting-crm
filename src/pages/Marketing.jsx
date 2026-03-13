import React from "react";
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent 
} from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { 
  Megaphone, 
  Target, 
  TrendingUp, 
  Users, 
  Mail, 
  Facebook, 
  Globe, 
  Search,
  Plus,
  ArrowUpRight,
  MoreHorizontal
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { cn } from "../utils/utils";

import CampaignForm from "../components/marketing/CampaignForm";

const channelData = [
  { name: "Google Ads", value: 45, color: "#2563eb" },
  { name: "Facebook", value: 25, color: "#4f46e5" },
  { name: "Referrals", value: 20, color: "#10b981" },
  { name: "Direct", value: 10, color: "#64748b" },
];

const campaignPerformance = [
  { month: "Jan", leads: 120, spend: 2400 },
  { month: "Feb", leads: 150, spend: 2800 },
  { month: "Mar", leads: 180, spend: 3200 },
  { month: "Apr", leads: 220, spend: 3800 },
  { month: "May", leads: 260, spend: 4200 },
];

const Marketing = () => {
  const [showCampaignForm, setShowCampaignForm] = React.useState(false);

  if (showCampaignForm) {
    return <CampaignForm onBack={() => setShowCampaignForm(false)} />;
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Marketing Center</h1>
          <p className="text-slate-500 font-semibold mt-1">Track campaigns, ROI, and lead generation performance.</p>
        </div>
        <Button 
          className="rounded-xl shadow-lg shadow-primary/20 h-12 px-6 font-bold"
          onClick={() => setShowCampaignForm(true)}
        >
          <Plus size={18} className="mr-2" />
          New Campaign
        </Button>
      </div>

      {/* ROI Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-premium bg-white p-6 flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl shadow-sm italic font-black">ROI</div>
              <ArrowUpRight className="text-emerald-500" />
           </div>
           <div className="mt-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Marketing ROI</p>
              <h2 className="text-3xl font-black text-slate-900">485%</h2>
              <p className="text-xs font-bold text-emerald-500 mt-2">+12% from last month</p>
           </div>
        </Card>
        
        <Card className="border-none shadow-premium bg-white p-6 flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl shadow-sm italic font-black">CPL</div>
              <TrendingUp className="text-blue-500" />
           </div>
           <div className="mt-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Cost Per Lead</p>
              <h2 className="text-3xl font-black text-slate-900">$24.50</h2>
              <p className="text-xs font-bold text-blue-500 mt-2">-4% Improvement</p>
           </div>
        </Card>

        <Card className="border-none shadow-premium bg-white p-6 flex flex-col justify-between">
           <div className="flex justify-between items-start">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl shadow-sm italic font-black">VAL</div>
              <Users className="text-emerald-500" />
           </div>
           <div className="mt-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Total Ad Revenue</p>
              <h2 className="text-3xl font-black text-slate-900">$184.2K</h2>
              <p className="text-xs font-bold text-emerald-500 mt-2">+22% Growth</p>
           </div>
        </Card>

        <Card className="border-none shadow-premium bg-slate-900 text-white p-6 flex flex-col justify-between overflow-hidden relative">
           <Megaphone className="absolute -bottom-4 -right-4 opacity-10" size={100} />
           <div className="flex justify-between items-start z-10">
              <div className="p-3 bg-white/10 text-white rounded-2xl shadow-sm italic font-black">ADS</div>
           </div>
           <div className="mt-6 z-10">
              <p className="text-[10px] font-black opacity-60 uppercase tracking-widest italic">Total Ad Spend</p>
              <h2 className="text-3xl font-black">$32,450</h2>
              <p className="text-xs font-bold text-slate-400 mt-2">Budget Utilized: 92%</p>
           </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Campaign Performance Chart */}
        <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-black text-slate-900 italic flex items-center gap-2">
               <TrendingUp size={20} className="text-primary" />
               Lead Generation Trend
            </CardTitle>
            <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={20} /></button>
          </CardHeader>
          <CardContent className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={campaignPerformance}>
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
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="leads" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Lead Source Distribution */}
        <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-black text-slate-900 italic flex items-center gap-2">
               <Target size={20} className="text-indigo-600" />
               Channel Distribution
            </CardTitle>
            <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={20} /></button>
          </CardHeader>
          <CardContent className="h-[350px] flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                   <Pie
                      data={channelData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                   >
                      {channelData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                   </Pie>
                   <Tooltip />
                </PieChart>
             </ResponsiveContainer>
             <div className="absolute flex flex-col items-center justify-center">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Top Source</p>
                <p className="text-2xl font-black text-slate-900">Ads</p>
             </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Campaigns Table */}
      <Card className="border-none shadow-premium overflow-hidden bg-white/40 backdrop-blur-xl">
        <CardHeader className="flex flex-row items-center justify-between">
           <CardTitle className="text-lg font-black text-slate-900 italic">Active Campaigns</CardTitle>
           <Button 
             variant="ghost" 
             className="font-bold text-primary"
             onClick={() => alert("Loading comprehensive marketing analytics...")}
           >
             View Full Report
           </Button>
        </CardHeader>
        <CardContent className="p-0">
           <table className="w-full text-left">
              <thead>
                 <tr className="bg-slate-50/50 border-y border-slate-100">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Campaign Name</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Leads</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">ROI</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                 {[
                   { name: "Spring Exterior Blitz", status: "Active", leads: 420, roi: "5.2x", icon: <Globe className="text-blue-500" /> },
                   { name: "Interior Kitchen Promo", status: "Scheduled", leads: 0, roi: "--", icon: <Mail className="text-indigo-500" /> },
                   { name: "Social Media Retargeting", status: "Active", leads: 1250, roi: "8.4x", icon: <Facebook className="text-blue-600" /> },
                 ].map((camp, i) => (
                   <tr key={i} className="hover:bg-white/60 transition-all group">
                      <td className="px-6 py-5">
                         <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-lg">{camp.icon}</div>
                            <span className="text-sm font-black text-slate-900">{camp.name}</span>
                         </div>
                      </td>
                      <td className="px-6 py-5">
                         <Badge variant={camp.status === 'Active' ? 'success' : 'info'} className="text-[9px] font-black uppercase tracking-widest">{camp.status}</Badge>
                      </td>
                      <td className="px-6 py-5 text-sm font-bold text-slate-700">{camp.leads}</td>
                      <td className="px-6 py-5 text-sm font-black text-slate-900">{camp.roi}</td>
                      <td className="px-6 py-5 text-right font-black">
                         <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                            <MoreHorizontal size={20} />
                         </button>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Marketing;
