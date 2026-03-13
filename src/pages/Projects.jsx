import React, { useState, useEffect } from "react";

import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent 
} from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Input } from "../components/ui/Input";
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Users, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Clock,
  Paintbrush,
  ArrowRight
} from "lucide-react";
import { cn } from "../utils/utils";
import { useNavigate } from "react-router-dom";


const projectsData = [
  { 
    id: "PRJ-101", 
    name: "Luxury Villa Exterior", 
    client: "Robert Fox", 
    status: "In Progress", 
    progress: 65, 
    crew: "Team Alpha", 
    pm: "Sales Person A", 
    deadline: "Mar 25",
    address: "Beverly Hills, CA"
  },
  { 
    id: "PRJ-102", 
    name: "Commercial Office Reno", 
    client: "Sarah Johnson", 
    status: "Planning", 
    progress: 15, 
    crew: "Team Beta", 
    pm: "Sales Person B", 
    deadline: "Apr 05",
    address: "Downtown LA"
  },
  { 
    id: "PRJ-103", 
    name: "Kitchen Cabinets Refinish", 
    client: "Michael Brown", 
    status: "In Progress", 
    progress: 85, 
    crew: "Team Gamma", 
    pm: "Sales Person A", 
    deadline: "Mar 18",
    address: "Pasadena, CA"
  },
  { 
    id: "PRJ-104", 
    name: "Full Interior Painting", 
    client: "Emily Davis", 
    status: "On Hold", 
    progress: 40, 
    crew: "None", 
    pm: "Sales Person C", 
    deadline: "Mar 20",
    address: "Santa Monica, CA"
  },
  { 
    id: "PRJ-105", 
    name: "High-Rise Lobby Update", 
    client: "David Wilson", 
    status: "Completed", 
    progress: 100, 
    crew: "Team AlphaPlus", 
    pm: "Operations Lead", 
    deadline: "Mar 10",
    address: "Westwood, CA"
  }
];

const Projects = () => {
  const navigate = useNavigate();
  const [view, setView] = useState("list"); // 'list' | 'form' | 'detail'
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState("In Progress");
  const [searchTerm, setSearchTerm] = useState("");
  const [allProjects, setAllProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = () => {
      const stored = localStorage.getItem("projects");
      const localProjects = JSON.parse(stored || "[]").map(p => ({
        id: p.id,
        name: p.projectName,
        client: p.clientName,
        status: p.stage || "Planning",
        progress: p.progress || 0,
        deadline: p.deadline || p.endDate || "TBD",
        address: p.address,
        crew: p.crew,
        pm: p.manager
      }));
      setAllProjects([...projectsData, ...localProjects]);
    };
    
    fetchProjects();
  }, []);


  const filteredProjects = allProjects.filter(p => {
    const matchesTab = activeTab === "Total" || p.status === activeTab;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });


  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress": return "text-blue-600 bg-blue-50";
      case "Planning": return "text-amber-600 bg-amber-50";
      case "On Hold": return "text-rose-600 bg-rose-50";
      case "Completed": return "text-emerald-600 bg-emerald-50";
      default: return "text-slate-600 bg-slate-50";
    }
  };

  const handleApplyNow = () => {
    navigate("/projects/new");
  };


  const handleViewDetails = (project) => {
    navigate(`/projects/${project.id}`);
  };

  // The internal 'view' state is no longer used for detail or form as they are standalone routes now.



  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Active Projects</h1>
          <p className="text-slate-500 font-semibold mt-1">Track job progress and crew assignments.</p>
        </div>
        <Button 
          className="rounded-xl shadow-lg shadow-primary/20 h-12 px-6 font-bold"
          onClick={handleApplyNow}
        >
          <Plus size={18} className="mr-2" />
          Add New Project
        </Button>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col xl:flex-row items-center justify-between gap-4">
        <div className="flex gap-2 bg-slate-100/50 p-1.5 rounded-2xl w-full xl:w-auto overflow-x-auto no-scrollbar">
          {["Total", "Planning", "In Progress", "On Hold", "Completed"].map(tab => {
            const count = tab === "Total" ? allProjects.length : allProjects.filter(p => p.status === tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all",
                  activeTab === tab ? "bg-white text-slate-900 shadow-premium" : "text-slate-400 hover:text-slate-600"
                )}
              >
                {tab}
                <span className={cn(
                   "px-2 py-0.5 rounded-lg text-[10px]",
                   activeTab === tab ? "bg-slate-900 text-white" : "bg-slate-200 text-slate-500"
                )}>{count}</span>
              </button>
            );
          })}

        </div>
        <div className="relative w-full xl:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <Input 
            placeholder="Search projects..." 
            className="pl-10 h-12 bg-white/40 border-white shadow-premium rounded-2xl backdrop-blur-md" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="border-none shadow-premium hover:shadow-2xl transition-all duration-300 group overflow-hidden bg-white/60 backdrop-blur-xl">
             <div className="h-2 w-full bg-slate-100 relative">
                <div 
                  className={cn(
                    "h-full transition-all duration-500",
                    project.status === 'Completed' ? "bg-emerald-500" : "bg-primary"
                  )} 
                  style={{ width: `${project.progress}%` }} 
                />
             </div>
             <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <h3 className="text-lg font-black text-slate-900 group-hover:text-primary transition-colors">{project.name}</h3>
                      <p className="text-xs font-bold text-slate-400 flex items-center gap-1.5 mt-1 uppercase tracking-widest">
                        <MapPin size={12} />
                        {project.address}
                      </p>
                   </div>
                   <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={20} /></button>
                </div>

                <div className="flex items-center justify-between mb-6">
                   <div className="flex -space-x-3">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                           <img src={`https://i.pravatar.cc/150?u=${project.id}${i}`} alt="Crew member" className="w-full h-full object-cover" />
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400">
                        +2
                      </div>
                   </div>
                   <div className={cn(
                     "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest",
                     getStatusColor(project.status)
                   )}>
                     {project.status}
                   </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-100/50">
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                         <Clock size={14} className="text-slate-300" />
                         Next: Prep & Masking
                      </div>
                      <p className="text-xs font-black text-slate-900">{project.progress}% Complete</p>
                   </div>
                   
                   <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                         <Users size={16} className="text-slate-300" />
                         <span className="text-[11px] font-black text-slate-700 uppercase tracking-widest">{project.crew}</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <Calendar size={16} className="text-slate-300" />
                         <span className="text-[11px] font-black text-slate-700 uppercase">{project.deadline}</span>
                      </div>
                   </div>
                </div>
                
                <Button 
                  variant="ghost" 
                  className="w-full mt-6 rounded-xl font-bold bg-slate-50 hover:bg-primary hover:text-white group-hover:shadow-lg transition-all border border-slate-100"
                  onClick={() => handleViewDetails(project)}
                >
                  View Full Project Details
                  <ArrowRight size={16} className="ml-2" />
                </Button>
             </CardContent>
          </Card>
        ))}
      </div>

      {filteredProjects.length === 0 && (
         <div className="py-32 flex flex-col items-center justify-center text-slate-400 space-y-6 bg-white/40 backdrop-blur-xl rounded-3xl border border-white shadow-premium">
            <div className="p-6 bg-slate-100/50 rounded-full">
               <Paintbrush size={64} className="opacity-20" />
            </div>
            <div className="text-center">
               <p className="text-xl font-black text-slate-900">No Projects Found</p>
               <p className="text-sm font-semibold mt-1">Try adjusting your filters or search criteria.</p>
            </div>
            <Button variant="outline" className="rounded-xl font-bold" onClick={() => { setSearchTerm(""); setActiveTab("Total"); }}>Clear Filters</Button>
         </div>
      )}
    </div>
  );
};

export default Projects;
