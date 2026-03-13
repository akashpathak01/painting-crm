import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Briefcase, 
  User, 
  MapPin, 
  Calendar,
  ChevronLeft,
  Target,
  Save,
  Loader2
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { cn } from "../utils/utils";

// Static data fallback
const projectsData = [
  { id: "PRJ-101", name: "Luxury Villa Exterior", client: "Robert Fox", status: "In Progress", progress: 65, crew: "Team Alpha", pm: "Sales Person A", deadline: "Mar 25", address: "Beverly Hills, CA" },
  { id: "PRJ-102", name: "Commercial Office Reno", client: "Sarah Johnson", status: "Planning", progress: 15, crew: "Team Beta", pm: "Sales Person B", deadline: "Apr 05", address: "Downtown LA" },
  { id: "PRJ-103", name: "Kitchen Cabinets Refinish", client: "Michael Brown", status: "In Progress", progress: 85, crew: "Team Gamma", pm: "Sales Person A", deadline: "Mar 18", address: "Pasadena, CA" },
  { id: "PRJ-104", name: "Full Interior Painting", client: "Emily Davis", status: "On Hold", progress: 40, crew: "None", pm: "Sales Person C", deadline: "Mar 20", address: "Santa Monica, CA" },
  { id: "PRJ-105", name: "High-Rise Lobby Update", client: "David Wilson", status: "Completed", progress: 100, crew: "Team AlphaPlus", pm: "Operations Lead", deadline: "Mar 10", address: "Westwood, CA" }
];

const CreateProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    projectName: "",
    clientName: "",
    startDate: "",
    endDate: "",
    address: "",
    description: "",
    crew: "Team Alpha",
    manager: "Alex Thompson",
    stage: "Planning"
  });

  const isEdit = !!id;

  useEffect(() => {
    if (isEdit) {
      const stored = localStorage.getItem("projects");
      const localProjects = JSON.parse(stored || "[]");
      let found = localProjects.find(p => String(p.id) === id);
      
      if (!found) {
        const staticFound = projectsData.find(p => String(p.id) === id);
        if (staticFound) {
          found = {
            projectName: staticFound.name,
            clientName: staticFound.client,
            startDate: "", // Static data doesn't have start date
            endDate: staticFound.deadline === "TBD" ? "" : staticFound.deadline,
            address: staticFound.address,
            description: "",
            crew: staticFound.crew,
            manager: staticFound.pm,
            stage: staticFound.status
          };
        }
      }

      if (found) {
        setFormData({
          projectName: found.projectName || found.name || "",
          clientName: found.clientName || found.client || "",
          startDate: found.startDate || "",
          endDate: found.endDate || found.deadline || "",
          address: found.address || "",
          description: found.description || "",
          crew: found.crew || "Team Alpha",
          manager: found.manager || found.pm || "Alex Thompson",
          stage: found.stage || found.status || "Planning"
        });
      }
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.projectName || !formData.clientName || !formData.address || !formData.startDate) {
      alert("Please fill in all required fields (Project Name, Client Name, Address, Start Date)");
      return;
    }

    setLoading(true);

    try {
      const stored = localStorage.getItem("projects");
      const localProjects = JSON.parse(stored || "[]");
      
      if (isEdit) {
        const updatedProjects = localProjects.map(p => {
          if (String(p.id) === id) {
            return {
              ...p,
              ...formData,
              status: formData.stage, // Syncing status
            };
          }
          return p;
        });
        
        // If it was a static project not yet in localStorage, we need to add it
        const exists = localProjects.some(p => String(p.id) === id);
        if (!exists) {
          updatedProjects.push({
            id: id,
            ...formData,
            status: formData.stage,
            progress: 0,
            activities: [{ title: 'Project Edited', description: 'Static project data imported and updated.', time: new Date().toLocaleString(), icon: 'ArrowRight' }]
          });
        }

        localStorage.setItem("projects", JSON.stringify(updatedProjects));
      } else {
        const newProject = {
          id: Date.now(),
          projectName: formData.projectName,
          clientName: formData.clientName,
          startDate: formData.startDate,
          address: formData.address,
          description: formData.description,
          crew: formData.crew,
          manager: formData.manager,
          stage: formData.stage,
          progress: 0,
          endDate: formData.endDate || "TBD",
          activities: [{ title: 'Project Created', description: 'Initial project setup completed.', time: new Date().toLocaleString(), icon: 'Plus' }]
        };

        localStorage.setItem("projects", JSON.stringify([...localProjects, newProject]));
      }

      // Redirect user
      navigate(isEdit ? `/projects/${id}` : "/projects");
    } catch (error) {
      console.error("Project processing failed", error);
    } finally {
      setLoading(false);
    }
  };



  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-8 pb-12"
    >
      <div className="flex items-center justify-between">
        <button 
          onClick={() => navigate("/projects")}
          className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-black text-xs uppercase tracking-widest"
        >
          <ChevronLeft size={16} />
          Back to Projects
        </button>
        <h1 className="text-2xl font-black text-slate-900 italic">Create New Project</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Name *</label>
                <div className="relative">
                  <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input 
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleChange}
                    placeholder="e.g. Modern Minimalist Exterior" 
                    className="pl-10 h-12 bg-white/50" 
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Client Name *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input 
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleChange}
                      placeholder="Robert Fox" 
                      className="pl-10 h-12 bg-white/50" 
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Start Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input 
                      type="date" 
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="pl-10 h-12 bg-white/50" 
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">End Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input 
                      type="date" 
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className="pl-10 h-12 bg-white/50" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Address *</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <Input 
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="123 Beverly Hills, CA" 
                      className="pl-10 h-12 bg-white/50" 
                      required
                    />
                  </div>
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
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full min-h-[120px] p-4 rounded-2xl bg-white/50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-semibold"
                  placeholder="Detail the painting requirements, surface types, and finishes..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Crew</label>
                  <select 
                    name="crew"
                    value={formData.crew}
                    onChange={handleChange}
                    className="w-full h-12 px-4 bg-white/50 border border-slate-200 rounded-2xl text-sm font-black text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                  >
                    <option>Team Alpha</option>
                    <option>Team Beta</option>
                    <option>Team Gamma</option>
                    <option>Unassigned</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Project Manager</label>
                  <select 
                    name="manager"
                    value={formData.manager}
                    onChange={handleChange}
                    className="w-full h-12 px-4 bg-white/50 border border-slate-200 rounded-2xl text-sm font-black text-slate-700 outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
                  >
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
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, stage: status }))}
                      className={cn(
                        "w-full py-3 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all text-left px-4 flex justify-between items-center group",
                        formData.stage === status ? "bg-primary border-primary text-white" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                      )}
                    >
                      {status}
                      {formData.stage === status && <div className="w-1.5 h-1.5 bg-white rounded-full shadow-[0_0_8px_white]" />}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Button 
            type="submit" 
            disabled={loading}
            className="w-full h-14 rounded-2xl shadow-xl shadow-primary/20 font-black text-lg tracking-tight transition-all active:scale-[0.98]"
          >
            {loading ? (
              <Loader2 className="animate-spin mr-2" />
            ) : (
              <Save size={20} className="mr-2" />
            )}
            {loading ? "CREATING..." : "CREATE PROJECT"}
          </Button>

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
      </form>
    </motion.div>
  );
};

export default CreateProject;
