import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { 
  Users, 
  UserPlus, 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Shield, 
  Activity,
  Award,
  CheckCircle2,
  Clock,
  Plus
} from "lucide-react";
import { cn } from "../utils/utils";
import { motion } from "framer-motion";
import MemberForm from "../components/team/MemberForm";

const teamData = [
  { id: 1, name: "Alex Thompson", role: "Owner", email: "owner@paintcrm.com", status: "Active", crew: "Management", avatar: "AT" },
  { id: 2, name: "Sarah Vance", role: "Sales", email: "sales@paintcrm.com", status: "Active", crew: "Sales Alpha", avatar: "SV" },
  { id: 3, name: "Mike Ross", role: "Staff", email: "staff@paintcrm.com", status: "Active", crew: "Team Alpha", avatar: "MR" },
  { id: 4, name: "Jessica Pearson", role: "Staff", email: "jessica@paintcrm.com", status: "On Leave", crew: "Team Beta", avatar: "JP" },
  { id: 5, name: "Harvey Specter", role: "Sales", email: "harvey@paintcrm.com", status: "Active", crew: "Sales Beta", avatar: "HS" },
];

const Team = () => {
  const [showMemberForm, setShowMemberForm] = useState(false);

  if (showMemberForm) {
    return <MemberForm onBack={() => setShowMemberForm(false)} />;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Team Management</h1>
          <p className="text-slate-500 font-semibold mt-1">Manage users, roles, and crew assignments.</p>
        </div>
        <Button 
          className="rounded-xl shadow-lg shadow-primary/20 h-12 px-6 font-bold"
          onClick={() => setShowMemberForm(true)}
        >
          <Plus size={18} className="mr-2" />
          Add Member
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-premium bg-blue-600 text-white p-6 relative overflow-hidden group">
           <Users className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-110 transition-transform" size={100} />
           <p className="text-xs font-black opacity-70 uppercase tracking-widest italic font-mono">Total Members</p>
           <h3 className="text-4xl font-black mt-2 font-serif tracking-tighter italic">24</h3>
           <div className="mt-4 flex items-center gap-2 text-[10px] bg-white/10 w-fit px-2 py-1 rounded-lg">
             <Activity size={12} className="text-blue-200" />
             <span>18 Currently Active</span>
           </div>
        </Card>
        
        <Card className="border-none shadow-premium bg-emerald-600 text-white p-6 relative overflow-hidden group">
           <Award className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-110 transition-transform" size={100} />
           <p className="text-xs font-black opacity-70 uppercase tracking-widest italic font-mono">Top Performer</p>
           <h3 className="text-2xl font-black mt-2 font-serif tracking-tighter italic">Sarah Vance</h3>
           <div className="mt-4 flex items-center gap-2 text-[10px] bg-white/10 w-fit px-2 py-1 rounded-lg">
             <CheckCircle2 size={12} className="text-emerald-200" />
             <span>98% Goal Achievement</span>
           </div>
        </Card>

        <Card className="border-none shadow-premium bg-slate-900 text-white p-6 relative overflow-hidden group">
           <Shield className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-110 transition-transform" size={100} />
           <p className="text-xs font-black opacity-70 uppercase tracking-widest italic font-mono">Active Crews</p>
           <h3 className="text-4xl font-black mt-2 font-serif tracking-tighter italic">06</h3>
           <div className="mt-4 flex items-center gap-2 text-[10px] bg-white/10 w-fit px-2 py-1 rounded-lg">
             <Clock size={12} className="text-blue-200" />
             <span>All On Schedule</span>
           </div>
        </Card>
      </div>

      {/* Team Table */}
      <Card className="border-none shadow-premium overflow-hidden bg-white/40 backdrop-blur-xl">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Member</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Role & Permissions</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Crew Assignment</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {teamData.map((member) => (
                  <tr key={member.id} className="hover:bg-white/60 transition-all group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center font-black text-slate-500 border border-slate-200 shadow-sm text-xs">
                          {member.avatar}
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 leading-tight group-hover:text-primary transition-colors">{member.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 mt-0.5">{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                         <Shield size={14} className={cn(
                           member.role === 'Owner' ? "text-primary" : 
                           member.role === 'Sales' ? "text-indigo-500" : "text-slate-400"
                         )} />
                         <span className="text-xs font-black text-slate-700 tracking-tight">{member.role}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <p className="text-xs font-bold text-slate-500">{member.crew}</p>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <Badge variant={member.status === 'Active' ? 'success' : 'default'} className="text-[8px] font-black uppercase tracking-widest px-2.5">
                         {member.status}
                       </Badge>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end gap-2">
                         <button className="p-2 text-slate-300 hover:text-blue-600 transition-colors"><Mail size={16} /></button>
                         <button className="p-2 text-slate-300 hover:text-indigo-600 transition-colors"><Phone size={16} /></button>
                         <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors"><MoreHorizontal size={16} /></button>
                      </div>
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

export default Team;
