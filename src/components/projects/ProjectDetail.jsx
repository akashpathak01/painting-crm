import React from "react";
import { motion } from "framer-motion";
import { 
  ChevronLeft, 
  MapPin, 
  Clock, 
  Users, 
  Calendar, 
  CheckCircle2, 
  AlertCircle,
  MoreHorizontal,
  ArrowRight,
  Paintbrush
} from "lucide-react";
import { Button } from "../ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { cn } from "../../utils/utils";

const ProjectDetail = ({ project, onBack, onEdit, onUpdateProgress }) => {
  if (!project) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-8 pb-10"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-3 bg-white shadow-premium rounded-2xl hover:bg-primary hover:text-white transition-all text-slate-400 group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">{project.name}</h1>
              <Badge variant={project.status === 'Completed' ? 'success' : 'primary'} className="uppercase tracking-widest text-[10px] font-black px-3 py-1">
                {project.status}
              </Badge>
            </div>
            <p className="text-slate-500 font-semibold flex items-center gap-2 mt-1">
              <MapPin size={14} /> {project.address}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            className="rounded-xl font-bold border-slate-200"
            onClick={onEdit}
          >
            Edit Project
          </Button>
          <Button 
            className="rounded-xl shadow-lg shadow-primary/20 font-black px-6"
            onClick={onUpdateProgress}
          >
            Update Progress
          </Button>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Progress Overview */}
          <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl overflow-hidden">
            <div className="h-2 w-full bg-slate-100 relative">
               <div 
                 className="h-full bg-primary transition-all duration-1000" 
                 style={{ width: `${project.progress}%` }} 
               />
            </div>
            <CardContent className="p-8">
              <div className="flex justify-between items-end mb-8">
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic font-mono mb-1">Completion Rate</p>
                   <h3 className="text-5xl font-black text-slate-900 font-serif italic tracking-tighter">{project.progress}%</h3>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic font-mono mb-1">Estimated Completion</p>
                   <p className="text-lg font-black text-slate-900">{project.deadline}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { label: 'Days Active', value: '12', icon: Clock, color: 'text-blue-500' },
                   { label: 'Crew Size', value: '5 Members', icon: Users, color: 'text-indigo-500' },
                   { label: 'Tasks Done', value: '18 / 24', icon: CheckCircle2, color: 'text-emerald-500' }
                 ].map((stat, i) => (
                   <div key={i} className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 flex items-center gap-4 transition-all hover:shadow-md">
                      <div className={cn("p-2 rounded-xl bg-white shadow-sm", stat.color)}>
                        <stat.icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                        <p className="text-sm font-black text-slate-900">{stat.value}</p>
                      </div>
                   </div>
                 ))}
              </div>
            </CardContent>
          </Card>

          {/* Project History/Timeline */}
          <div className="space-y-6">
             <h3 className="text-xl font-black text-slate-900 italic flex items-center gap-3">
               <Clock size={22} className="text-primary" />
               Latest Activity
             </h3>
             <div className="space-y-4">
                {[
                  { title: 'Base Coat Application', description: 'Team Alpha completed the first layer of primer on all exterior walls.', time: '2 hours ago', icon: Paintbrush },
                  { title: 'Site Inspection', description: 'Operations Lead reviewed the masking work and approved for painting.', time: 'Yesterday, 4:30 PM', icon: CheckCircle2 },
                  { title: 'Project Started', description: 'Equipment delivered and site preparation commenced.', time: 'Mar 12, 9:00 AM', icon: ArrowRight }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                       <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                          <item.icon size={18} />
                       </div>
                       {i < 2 && <div className="w-0.5 h-full bg-slate-100 my-1" />}
                    </div>
                    <div className="pb-6">
                       <p className="text-sm font-black text-slate-900">{item.title}</p>
                       <p className="text-xs font-semibold text-slate-500 mt-1">{item.description}</p>
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{item.time}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           <Card className="border-none shadow-premium bg-slate-900 text-white p-6 relative overflow-hidden">
             <Users className="absolute -bottom-4 -right-4 opacity-5" size={120} />
             <h4 className="text-xs font-black opacity-60 uppercase tracking-widest italic mb-6">Crew Assignment</h4>
             
             <div className="space-y-4">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 italic">Current Team</p>
                   <p className="text-lg font-black italic">{project.crew}</p>
                   <div className="flex -space-x-2 mt-3">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 overflow-hidden shadow-premium">
                           <img src={`https://i.pravatar.cc/150?u=crew${i}`} alt="Crew member" className="w-full h-full object-cover" />
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-white/10 flex items-center justify-center text-[10px] font-black text-slate-400">
                        +1
                      </div>
                   </div>
                </div>

                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1 italic">Project Manager</p>
                   <p className="text-sm font-bold">{project.pm || 'Not Assigned'}</p>
                </div>
             </div>
             
             <Button variant="ghost" className="w-full mt-6 text-white bg-white/5 border-white/10 hover:bg-white/10 rounded-xl text-xs font-black uppercase tracking-widest">
               Manage Team
             </Button>
           </Card>

           <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/20">
              <div className="flex items-center gap-3 mb-4">
                 <div className="p-2 bg-amber-500 text-white rounded-lg"><AlertCircle size={20} /></div>
                 <p className="text-sm font-black text-slate-900 italic underline decoration-amber-500/30">Next Landmark</p>
              </div>
              <p className="text-xs font-bold text-slate-600 leading-relaxed uppercase tracking-tight">
                Client meeting scheduled for Mar 22nd to review trim colors and textures.
              </p>
           </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectDetail;
