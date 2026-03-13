import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
  Paintbrush,
  X,
  Plus,
  Loader2
} from "lucide-react";

import { Button } from "../components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { cn } from "../utils/utils";

// Mock static data for fallback (should match Projects.jsx)
const projectsData = [
  { id: "PRJ-101", name: "Luxury Villa Exterior", client: "Robert Fox", status: "In Progress", progress: 65, crew: "Team Alpha", pm: "Sales Person A", deadline: "Mar 25", address: "Beverly Hills, CA" },
  { id: "PRJ-102", name: "Commercial Office Reno", client: "Sarah Johnson", status: "Planning", progress: 15, crew: "Team Beta", pm: "Sales Person B", deadline: "Apr 05", address: "Downtown LA" },
  { id: "PRJ-103", name: "Kitchen Cabinets Refinish", client: "Michael Brown", status: "In Progress", progress: 85, crew: "Team Gamma", pm: "Sales Person A", deadline: "Mar 18", address: "Pasadena, CA" },
  { id: "PRJ-104", name: "Full Interior Painting", client: "Emily Davis", status: "On Hold", progress: 40, crew: "None", pm: "Sales Person C", deadline: "Mar 20", address: "Santa Monica, CA" },
  { id: "PRJ-105", name: "High-Rise Lobby Update", client: "David Wilson", status: "Completed", progress: 100, crew: "Team AlphaPlus", pm: "Operations Lead", deadline: "Mar 10", address: "Westwood, CA" }
];

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [updateData, setUpdateData] = useState({
    progress: 0,
    tasksDone: "0 / 0",
    status: "Planning"
  });

  useEffect(() => {
    const loadProject = () => {
      const localProjects = JSON.parse(localStorage.getItem("projects") || "[]");
      let found = localProjects.find(p => String(p.id) === id);
      
      if (!found) {
        // Search in static data
        const staticFound = projectsData.find(p => String(p.id) === id);
        if (staticFound) {
          found = {
            ...staticFound,
            projectName: staticFound.name,
            clientName: staticFound.client,
            stage: staticFound.status,
            manager: staticFound.pm,
            activities: [
               { title: 'Project Started', description: 'Equipment delivered and site preparation commenced.', time: 'Mar 12, 9:00 AM', icon: 'ArrowRight' }
            ]
          };
        }
      } else {
        // Ensure activities exist
        if (!found.activities) {
          found.activities = [
            { title: 'Project Created', description: 'Initial project setup completed.', time: new Date().toLocaleString(), icon: 'Plus' }
          ];
        }
      }
      
      if (found) {
        setProject(found);
        setUpdateData({
          progress: found.progress || 0,
          tasksDone: found.tasksDone || "18 / 24",
          status: found.stage || found.status || "Planning"
        });
      }
    };

    loadProject();
  }, [id]);

  const handleUpdateProgress = () => {
    const localProjects = JSON.parse(localStorage.getItem("projects") || "[]");
    const newActivity = {
      title: 'Progress Update',
      description: `Project progress updated to ${updateData.progress}% (${updateData.status}).`,
      time: new Date().toLocaleString(),
      icon: 'Paintbrush'
    };

    const updatedProject = {
      ...project,
      progress: updateData.progress,
      tasksDone: updateData.tasksDone,
      stage: updateData.status,
      status: updateData.status,
      activities: [newActivity, ...(project.activities || [])]
    };

    let newProjects;
    const exists = localProjects.find(p => String(p.id) === id);
    if (exists) {
      newProjects = localProjects.map(p => String(p.id) === id ? updatedProject : p);
    } else {
      newProjects = [...localProjects, updatedProject];
    }

    localStorage.setItem("projects", JSON.stringify(newProjects));
    setProject(updatedProject);
    setShowProgressModal(false);
  };

  if (!project) return (
    <div className="flex items-center justify-center py-20">
      <div className="text-center space-y-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto" />
        <p className="text-slate-500 font-bold tracking-tight">Loading Project Details...</p>
      </div>
    </div>
  );

  const getIcon = (iconName) => {
    switch(iconName) {
      case 'Paintbrush': return Paintbrush;
      case 'CheckCircle2': return CheckCircle2;
      case 'ArrowRight': return ArrowRight;
      case 'Plus': return Plus;
      default: return Clock;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8 pb-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate("/projects")}
            className="p-3 bg-white shadow-premium rounded-2xl hover:bg-primary hover:text-white transition-all text-slate-400 group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">{project.projectName || project.name}</h1>
              <Badge variant={project.status === 'Completed' ? 'success' : 'primary'} className="uppercase tracking-widest text-[10px] font-black px-3 py-1">
                {project.status || project.stage}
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
            onClick={() => navigate(`/projects/edit/${id}`)}
          >
            Edit Project
          </Button>
          <Button 
            className="rounded-xl shadow-lg shadow-primary/20 font-black px-6"
            onClick={() => setShowProgressModal(true)}
          >
            Update Progress
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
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
                   <p className="text-lg font-black text-slate-900">{project.deadline || project.endDate || "TBD"}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { label: 'Days Active', value: '12', icon: Clock, color: 'text-blue-500' },
                   { label: 'Crew Size', value: '5 Members', icon: Users, color: 'text-indigo-500' },
                   { label: 'Tasks Done', value: project.tasksDone || '18 / 24', icon: CheckCircle2, color: 'text-emerald-500' }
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

          <div className="space-y-6">
             <h3 className="text-xl font-black text-slate-900 italic flex items-center gap-3">
               <Clock size={22} className="text-primary" />
               Latest Activity
             </h3>
             <div className="space-y-4">
                {(project.activities || []).map((item, i) => (
                  <div key={i} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                       <div className="w-10 h-10 rounded-full bg-white shadow-sm border border-slate-100 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                          {React.createElement(getIcon(item.icon), { size: 18 })}
                       </div>
                       {i < (project.activities?.length - 1) && <div className="w-0.5 h-full bg-slate-100 my-1" />}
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
                   <p className="text-sm font-bold">{project.manager || project.pm || 'Not Assigned'}</p>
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

      {/* Progress Modal */}
      <AnimatePresence>
        {showProgressModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowProgressModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-lg font-black italic tracking-tight">Update Project Progress</h3>
                <button onClick={() => setShowProgressModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Completion Rate (%)</label>
                  <Input 
                    type="number" 
                    value={updateData.progress}
                    onChange={(e) => setUpdateData({...updateData, progress: parseInt(e.target.value)})}
                    max="100" min="0" 
                    className="h-12 text-lg font-black"
                  />
                  <input 
                    type="range" 
                    value={updateData.progress}
                    onChange={(e) => setUpdateData({...updateData, progress: parseInt(e.target.value)})}
                    className="w-full accent-primary h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tasks Done (e.g. 18 / 24)</label>
                  <Input 
                    value={updateData.tasksDone}
                    onChange={(e) => setUpdateData({...updateData, tasksDone: e.target.value})}
                    placeholder="18 / 24" 
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Current Status</label>
                  <select 
                    value={updateData.status}
                    onChange={(e) => setUpdateData({...updateData, status: e.target.value})}
                    className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-black text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                  >
                    <option>Planning</option>
                    <option>In Progress</option>
                    <option>On Hold</option>
                    <option>Completed</option>
                  </select>
                </div>
                <Button onClick={handleUpdateProgress} className="w-full h-14 rounded-2xl shadow-xl shadow-primary/20 font-black text-lg mt-4">
                  Save Changes
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default ProjectDetail;
