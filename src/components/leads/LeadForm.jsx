import React from "react";
import { motion } from "framer-motion";
import { 
  X, 
  Save, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Tag, 
  DollarSign, 
  Target,
  ChevronLeft,
  Briefcase
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { cn } from "../../utils/utils";

const LeadForm = ({ onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-black text-xs uppercase tracking-widest"
        >
          <ChevronLeft size={16} />
          Back to Leads
        </button>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack} className="rounded-xl font-bold">Cancel</Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 px-8 font-black">
            <Save size={18} className="mr-2" />
            CREATE LEAD
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form Allocation */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
            <CardHeader className="border-b border-slate-100/50 pb-6">
              <CardTitle className="text-xl font-black text-slate-900 italic flex items-center gap-3">
                <User size={22} className="text-primary" />
                Customer Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input placeholder="e.g. Robert Fox" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input placeholder="robert@example.com" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input placeholder="(555) 000-0000" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input placeholder="City, State" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
            <CardHeader className="border-b border-slate-100/50 pb-6">
              <CardTitle className="text-xl font-black text-slate-900 italic flex items-center gap-3">
                <Briefcase size={22} className="text-primary" />
                Project Specification
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Description</label>
                <textarea 
                  className="w-full min-h-[120px] p-4 rounded-2xl bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-semibold"
                  placeholder="Tell us about the project requirements..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Est. Project Value</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input placeholder="0.00" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Lead Source</label>
                  <select className="w-full h-12 px-4 bg-white/50 border border-slate-200 rounded-2xl text-sm font-black text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                    <option>Google Search</option>
                    <option>Facebook Ads</option>
                    <option>Referral</option>
                    <option>Website</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-8">
          <Card className="border-none shadow-premium bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Target size={120} />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-black italic">Classification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black opacity-60 uppercase tracking-widest italic">Priority Status</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Cold", "Warm", "Hot"].map(p => (
                    <button 
                      key={p}
                      className={cn(
                        "py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter border transition-all",
                        p === 'Hot' ? "bg-rose-500 border-rose-500 text-white" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black opacity-60 uppercase tracking-widest italic">Lead Category</label>
                <div className="space-y-2">
                  {["Interior Painting", "Exterior Painting", "Commercial", "Cabinet Refinishing"].map(c => (
                    <div key={c} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors cursor-pointer group">
                      <div className="w-4 h-4 rounded border-2 border-white/20 group-hover:border-primary transition-colors flex items-center justify-center">
                         {c === 'Interior Painting' && <div className="w-2 h-2 bg-primary rounded-sm" />}
                      </div>
                      <span className="text-xs font-bold">{c}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="p-6 rounded-3xl bg-primary/10 border border-primary/20 flex flex-col items-center text-center">
             <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary/20">
                <Target size={24} />
             </div>
             <p className="text-sm font-black text-slate-900 italic">Smart Assign</p>
             <p className="text-[10px] font-bold text-slate-500 mt-1 leading-relaxed">
               This lead will be automatically assigned to the best performing sales representative.
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LeadForm;
