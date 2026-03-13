import React, { useState, useMemo } from "react";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Download, 
  Plus, 
  Phone, 
  MessageSquare, 
  Mail, 
  ChevronDown,
  Tag,
  Calendar
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Badge } from "../ui/Badge";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { cn } from "../../utils/utils";
import LeadForm from "./LeadForm";

const leadsData = [
  { id: 1, name: "John Smith", email: "john@example.com", phone: "(555) 123-4567", status: "New", source: "Google", value: "$4,500", date: "2024-03-12", priority: "Hot" },
  { id: 2, name: "Sarah Johnson", email: "sarah@example.com", phone: "(555) 987-6543", status: "Contacted", source: "Referral", value: "$2,800", date: "2024-03-11", priority: "Warm" },
  { id: 3, name: "Michael Brown", email: "michael@example.com", phone: "(555) 456-7890", status: "Estimate Sent", source: "Facebook", value: "$12,000", date: "2024-03-10", priority: "Hot" },
  { id: 4, name: "Emily Davis", email: "emily@example.com", phone: "(555) 234-5678", status: "Negotiation", source: "Google", value: "$7,200", date: "2024-03-09", priority: "Cold" },
  { id: 5, name: "David Wilson", email: "david@example.com", phone: "(555) 876-5432", status: "Won", source: "Direct", value: "$5,500", date: "2024-03-08", priority: "Warm" },
  { id: 6, name: "Amy Adams", email: "amy@example.com", phone: "(555) 111-2222", status: "New", source: "Google", value: "$3,100", date: "2024-03-12", priority: "Hot" },
];

const LeadTable = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const filteredLeads = useMemo(() => {
    return leadsData.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           lead.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "All" || lead.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  if (showForm) {
    return <LeadForm onBack={() => setShowForm(false)} />;
  }

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white/40 backdrop-blur-xl p-4 rounded-2xl border border-white shadow-premium">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input 
              placeholder="Search by name or email..." 
              className="pl-10 h-11 bg-white/50 border-slate-200/60 rounded-xl" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="h-11 px-4 bg-white/50 border border-slate-200/60 rounded-xl text-sm font-bold text-slate-600 outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none pr-10 relative"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2364748b\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '16px' }}
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Estimate Sent">Estimate Sent</option>
            <option value="Negotiation">Negotiation</option>
            <option value="Won">Won</option>
          </select>
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Button 
            variant="secondary" 
            className="h-11 px-5 rounded-xl border-slate-200 font-bold"
            onClick={() => alert("Exporting leads...")}
          >
            <Download size={18} className="mr-2" />
            Export
          </Button>
          <Button 
            className="h-11 px-5 rounded-xl shadow-lg shadow-primary/20 font-bold"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} className="mr-2" />
            Create Lead
          </Button>
        </div>
      </div>

      {/* Table Card */}
      <Card className="shadow-premium border-none overflow-hidden bg-white/40 backdrop-blur-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Information</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Priority</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Value & Source</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Connect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/60 transition-all group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-primary flex flex-col items-center justify-center font-black text-sm shadow-sm border border-blue-100">
                          {lead.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 group-hover:text-primary transition-colors">{lead.name}</p>
                          <p className="text-xs font-semibold text-slate-500 flex items-center gap-1.5 mt-0.5">
                            <Mail size={12} className="text-slate-300" />
                            {lead.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={cn(
                        "inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                        lead.priority === 'Hot' ? "bg-rose-100 text-rose-600" : lead.priority === 'Warm' ? "bg-amber-100 text-amber-600" : "bg-blue-100 text-blue-600"
                      )}>
                        {lead.priority}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <Badge variant={
                        lead.status === 'Won' ? 'success' : 
                        lead.status === 'New' ? 'primary' : 
                        lead.status === 'Contacted' ? 'info' : 'warning'
                      } className="font-black tracking-widest text-[9px] uppercase px-3">
                        {lead.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-black text-slate-900 italic">{lead.value}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 flex items-center gap-1.5">
                        <Tag size={10} />
                        {lead.source}
                      </p>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button 
                            onClick={() => alert(`Calling ${lead.name}...`)}
                            title="Call Client" 
                            className="p-2.5 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-sm"
                          >
                            <Phone size={16} />
                          </button>
                          <button 
                            onClick={() => alert(`Messaging ${lead.name}...`)}
                            title="SMS Client" 
                            className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                          >
                            <MessageSquare size={16} />
                          </button>
                          <button 
                            onClick={() => alert(`Emailing ${lead.name}...`)}
                            title="Send Email" 
                            className="p-2.5 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-600 hover:text-white transition-all shadow-sm"
                          >
                            <Mail size={16} />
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
          {filteredLeads.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center text-slate-400 space-y-4">
              <Search size={48} className="opacity-20" />
              <p className="font-bold">No leads found matching your criteria.</p>
              <Button variant="ghost" onClick={() => { setSearchTerm(""); setStatusFilter("All"); }}>Clear All Filters</Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LeadTable;
