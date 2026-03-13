import React from "react";
import { motion } from "framer-motion";
import { 
  X, 
  Save, 
  User, 
  Mail, 
  Shield, 
  UserPlus,
  ChevronLeft,
  Phone,
  Lock
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { cn } from "../../utils/utils";

const MemberForm = ({ onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-black text-xs uppercase tracking-widest"
        >
          <ChevronLeft size={16} />
          Back to Team
        </button>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack} className="rounded-xl font-bold">Cancel</Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 px-8 font-black">
            <Save size={18} className="mr-2" />
            ADD MEMBER
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
        <CardHeader className="border-b border-slate-100/50 pb-6 text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4 shadow-inner">
             <UserPlus size={32} />
          </div>
          <CardTitle className="text-2xl font-black text-slate-900 italic">
            Add New Member
          </CardTitle>
          <p className="text-slate-500 font-semibold mt-1">Fill in the details to add a new crew member.</p>
        </CardHeader>
        <CardContent className="pt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <Input placeholder="e.g. Mike Ross" className="pl-10 h-12 bg-white/50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <Input placeholder="(555) 000-0000" className="pl-10 h-12 bg-white/50" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <Input placeholder="mike.ross@pantingcrm.com" className="pl-10 h-12 bg-white/50" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <Input type="password" placeholder="••••••••" className="pl-10 h-12 bg-white/50" />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assign Role</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                { label: 'Admin', icon: Shield, color: 'text-rose-500' },
                { label: 'Sales', icon: Shield, color: 'text-indigo-500' },
                { label: 'Staff', icon: Shield, color: 'text-slate-500' }
              ].map(role => (
                <button 
                  key={role.label}
                  className="p-4 rounded-2xl bg-white/50 border border-slate-200 hover:border-primary hover:bg-white transition-all text-left flex flex-col gap-2 group"
                >
                  <role.icon size={20} className={cn(role.color, "group-hover:scale-110 transition-transform")} />
                  <span className="text-sm font-black text-slate-900">{role.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 italic text-center">
             <p className="text-xs text-slate-500 font-medium">
               New member will receive an automated email with their login credentials.
             </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};


export default MemberForm;
