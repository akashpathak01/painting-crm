import React from "react";
import { motion } from "framer-motion";
import { 
  X, 
  Save, 
  Briefcase, 
  User, 
  MapPin, 
  Calendar,
  ChevronLeft,
  Target
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { cn } from "../../utils/utils";

const ProjectForm = ({ onBack }) => {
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
          Back to Projects
        </button>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack} className="rounded-xl font-bold">Cancel</Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 px-8 font-black">
            <Save size={18} className="mr-2" />
            CREATE PROJECT
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
            <CardHeader className="border-b border-slate-100/50 pb-6">
              <CardTitle className="text-xl font-black text-slate-900 italic flex items-center gap-3">
                <Briefcase size={22} className="text-primary" />
                Project Essentials
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Name</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input placeholder="e.g. Modern Minimalist Exterior" className="pl-10 h-12 bg-white/50" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Client Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input placeholder="Robert Fox" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input type="date" className="pl-10 h-12 bg-white/50" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input placeholder="123 Beverly Hills, CA" className="pl-10 h-12 bg-white/50" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
            <CardHeader className="border-b border-slate-100/50 pb-6">
              <CardTitle className="text-xl font-black text-slate-900 italic flex items-center gap-3">
                <Target size={22} className="text-primary" />
                Scope & Team
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Description</label>
                <textarea 
                  className="w-full min-h-[120px] p-4 rounded-2xl bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-semibold"
                  placeholder="Detail the painting requirements, surface types, and finishes..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Crew</label>
                  <select className="w-full h-12 px-4 bg-white/50 border border-slate-200 rounded-2xl text-sm font-black text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                    <option>Team Alpha</option>
                    <option>Team Beta</option>
                    <option>Team Gamma</option>
                    <option>Unassigned</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Manager</label>
                  <select className="w-full h-12 px-4 bg-white/50 border border-slate-200 rounded-2xl text-sm font-black text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                    <option>Alex Thompson</option>
                    <option>Sarah Vance</option>
                    <option>Mike Ross</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="border-none shadow-premium bg-slate-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Target size={120} />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-black italic">Project Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 relative z-10">
              <div className="space-y-3">
                <label className="text-[10px] font-black opacity-60 uppercase tracking-widest italic">Workflow Stage</label>
                <div className="space-y-2">
                  {["Planning", "In Progress", "On Hold", "Completed"].map(status => (
                    <button 
                      key={status}
                      className={cn(
                        "w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all text-left px-4 flex justify-between items-center group",
                        status === 'Planning' ? "bg-primary border-primary text-white" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                      )}
                    >
                      {status}
                      {status === 'Planning' && <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]" />}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col items-center text-center">
             <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/20">
                <Save size={24} />
             </div>
             <p className="text-sm font-black text-slate-900 italic">Auto-Save Enabled</p>
             <p className="text-[10px] font-bold text-slate-500 mt-1 leading-relaxed">
               Your changes are saved locally as you type to prevent data loss.
             </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectForm;
