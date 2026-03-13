import React, { useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { 
  Plus, 
  Download, 
  FileText, 
  Send, 
  CheckCircle2, 
  MoreHorizontal, 
  Search,
  Filter,
  DollarSign,
  TrendingUp,
  Clock,
  User,
  ArrowRight
} from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { cn } from "../utils/utils";

const estimatesData = [
  { id: "EST-001", client: "John Smith", project: "Interior Painting - Kitchen", amount: "$4,500", status: "Draft", date: "2024-03-12", validity: "7 Days" },
  { id: "EST-002", client: "Sarah Johnson", project: "Exterior Main House", amount: "$2,800", status: "Sent", date: "2024-03-11", validity: "14 Days" },
  { id: "EST-003", client: "Michael Brown", project: "Commercial Warehouse", amount: "$12,000", status: "Approved", date: "2024-03-10", validity: "30 Days" },
  { id: "EST-004", client: "Emily Davis", project: "Living Room Accent Wall", amount: "$7,200", status: "Sent", date: "2024-03-09", validity: "5 Days" },
  { id: "EST-005", client: "David Wilson", project: "Full Exterior Reno", amount: "$5,500", status: "Rejected", date: "2024-03-08", validity: "Expired" },
];

import EstimateForm from "../components/estimates/EstimateForm";

const Estimates = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const filteredEstimates = useMemo(() => {
    return estimatesData.filter(est => {
      const matchesSearch = est.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           est.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTab = activeTab === "All" || est.status === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchTerm, activeTab]);

  if (showForm) {
    return (
      <div className="pb-10">
        <EstimateForm onBack={() => setShowForm(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Estimates & Quotations</h1>
          <p className="text-slate-500 font-semibold mt-1">Manage, track, and send professional painting quotes.</p>
        </div>
        <Button 
          onClick={() => setShowForm(true)}
          className="rounded-xl shadow-lg shadow-primary/20 h-12 px-6 font-bold"
        >
          <Plus size={18} className="mr-2" />
          Create New Estimate
        </Button>
      </div>

      {/* High Impact Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-none shadow-premium bg-gradient-to-br from-blue-600 to-blue-700 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <Clock size={80} />
          </div>
          <CardContent className="p-6 relative z-10">
             <p className="text-xs font-black opacity-70 uppercase tracking-widest italic">Pending Approval</p>
             <h2 className="text-4xl font-black mt-1">12</h2>
             <p className="mt-4 text-[10px] font-bold bg-white/10 w-fit px-2 py-1 rounded-lg backdrop-blur-md">Value: $42,500</p>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-premium bg-gradient-to-br from-indigo-600 to-indigo-700 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <Send size={80} />
          </div>
          <CardContent className="p-6 relative z-10">
             <p className="text-xs font-black opacity-70 uppercase tracking-widest italic">Sent This Month</p>
             <h2 className="text-4xl font-black mt-1">24</h2>
             <p className="mt-4 text-[10px] font-bold bg-white/10 w-fit px-2 py-1 rounded-lg backdrop-blur-md">Value: $88,200</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-premium bg-gradient-to-br from-emerald-600 to-emerald-700 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <CheckCircle2 size={80} />
          </div>
          <CardContent className="p-6 relative z-10">
             <p className="text-xs font-black opacity-70 uppercase tracking-widest italic">Approved Jobs</p>
             <h2 className="text-4xl font-black mt-1">48</h2>
             <p className="mt-4 text-[10px] font-bold bg-white/10 w-fit px-2 py-1 rounded-lg backdrop-blur-md">Value: $156,000</p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-premium bg-slate-900 text-white overflow-hidden relative group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <TrendingUp size={80} />
          </div>
          <CardContent className="p-6 relative z-10">
             <p className="text-xs font-black opacity-70 uppercase tracking-widest italic">Conversion Rate</p>
             <h2 className="text-4xl font-black mt-1">64%</h2>
             <p className="mt-4 text-[10px] font-bold bg-white/10 w-fit px-2 py-1 rounded-lg backdrop-blur-md">+4.2% Growth</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/40 backdrop-blur-xl p-4 rounded-2xl border border-white shadow-premium">
         <div className="flex gap-2 bg-slate-100/50 p-1 rounded-xl">
            {["All", "Draft", "Sent", "Approved"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all",
                  activeTab === tab ? "bg-white text-slate-900 shadow-sm" : "text-slate-400 hover:text-slate-600"
                )}
              >
                {tab}
              </button>
            ))}
         </div>
         <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input 
              placeholder="Search by client or ID..." 
              className="pl-10 h-11 bg-white/50 border-slate-200/60 rounded-xl" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
      </div>

      {/* Estimates Table */}
      <Card className="border-none shadow-premium overflow-hidden bg-white/40 backdrop-blur-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">ID & Creation Date</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Client & Project</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Estimate Amount</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEstimates.map((est) => (
                  <tr key={est.id} className="hover:bg-white/60 transition-all group">
                    <td className="px-6 py-5">
                      <p className="text-sm font-black text-primary italic">{est.id}</p>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest">{est.date}</p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200 shadow-sm">
                           <User size={18} />
                         </div>
                         <div>
                            <p className="text-sm font-black text-slate-900">{est.client}</p>
                            <p className="text-xs font-semibold text-slate-500 truncate max-w-[200px]">{est.project}</p>
                         </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-black text-slate-900 italic">{est.amount}</p>
                      <p className="text-[10px] font-black text-slate-400 mt-1 flex items-center gap-1 uppercase tracking-widest">
                        Valid: <span className="text-emerald-600">{est.validity}</span>
                      </p>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <Badge variant={
                        est.status === 'Approved' ? 'success' : 
                        est.status === 'Sent' ? 'info' : 
                        est.status === 'Rejected' ? 'danger' : 'default'
                      } className="font-black tracking-widest text-[9px] uppercase px-3 shadow-sm border-none">
                        {est.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end gap-2 pr-2">
                        <button 
                          onClick={() => alert(`Downloading PDF for ${est.id}...`)}
                          title="Download PDF" 
                          className="p-2.5 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-sm"
                        >
                          <Download size={16} />
                        </button>
                        <button 
                          onClick={() => alert(`Preparing to send ${est.id} to ${est.client}...`)}
                          title="Send to Client" 
                          className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                        >
                          <Send size={16} />
                        </button>
                        <button 
                          onClick={() => alert(`Marking ${est.id} as Approved.`)}
                          title="Mark Approved" 
                          className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-600 hover:text-white transition-all shadow-sm"
                        >
                          <CheckCircle2 size={16} />
                        </button>
                        <div className="w-px h-6 bg-slate-100 mx-1" />
                        <button className="p-2.5 text-slate-300 hover:text-slate-600 transition-colors">
                          <MoreHorizontal size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredEstimates.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400 space-y-4">
               <FileText size={48} className="opacity-20" />
               <p className="font-bold">No estimates found in "{activeTab}" category.</p>
               <Button variant="ghost" className="font-bold" onClick={() => { setSearchTerm(""); setActiveTab("All"); }}>Reset All View</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Estimates;
