import React from "react";
import { motion } from "framer-motion";
import { 
  X, 
  Save, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  ChevronLeft,
  Paintbrush,
  Video,
  FileText,
  AlertCircle
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { cn } from "../../utils/utils";

const EventForm = ({ onBack }) => {
  const [formData, setFormData] = React.useState({
    title: "",
    date: "",
    startTime: "",
    location: "",
    type: "Site Visit"
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.date) {
      return;
    }

    const newEvent = {
      id: Date.now(),
      ...formData,
      start: formData.startTime ? `${formData.date}T${formData.startTime}` : formData.date,
      color: formData.type === 'Site Visit' ? "#2563eb" : 
             formData.type === 'Estimate' ? "#4f46e5" : 
             formData.type === 'Internal' ? "#f59e0b" : "#e11d48"
    };

    const existingEvents = JSON.parse(localStorage.getItem("calendarEvents") || "[]");
    localStorage.setItem(
      "calendarEvents",
      JSON.stringify([...existingEvents, newEvent])
    );

    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-2xl mx-auto"
    >
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-between mb-8">
          <button 
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-primary transition-colors font-black text-xs uppercase tracking-widest"
          >
            <ChevronLeft size={16} />
            Back to Calendar
          </button>
          <div className="flex items-center gap-3">
            <Button type="button" variant="ghost" onClick={onBack} className="rounded-xl font-bold">Cancel</Button>
            <Button type="submit" className="rounded-xl shadow-lg shadow-primary/20 px-8 font-black bg-blue-600 text-white">
              <Save size={18} className="mr-2" />
              SAVE EVENT
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl shrink-0">
          <CardHeader className="border-b border-slate-100/50 pb-6 text-center">
            <div className="mx-auto w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-inner">
               <Calendar size={32} />
            </div>
            <CardTitle className="text-2xl font-black text-slate-900 italic">
              Schedule New Event
            </CardTitle>
            <p className="text-slate-500 font-semibold mt-1">Add a new appointment or task to the system.</p>
          </CardHeader>
          <CardContent className="pt-8 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Event Title</label>
              <div className="relative">
                <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <Input 
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Interior Consultation - 123 Maple St" 
                  className="pl-10 h-12 bg-white/50" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Event Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input 
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="pl-10 h-12 bg-white/50" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Start Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input 
                    name="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={handleChange}
                    className="pl-10 h-12 bg-white/50" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Location / Link</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <Input 
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Physical address or meeting link" 
                  className="pl-10 h-12 bg-white/50" 
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Event Type</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { label: 'Site Visit', icon: Paintbrush, color: 'text-blue-500', bg: 'bg-blue-50' },
                  { label: 'Estimate', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                  { label: 'Internal', icon: User, color: 'text-amber-500', bg: 'bg-amber-50' },
                  { label: 'Urgent', icon: AlertCircle, color: 'text-rose-500', bg: 'bg-rose-50' }
                ].map(type => (
                  <button 
                    type="button"
                    key={type.label}
                    onClick={() => setFormData(prev => ({ ...prev, type: type.label }))}
                    className={cn(
                      "p-3 rounded-2xl bg-white/50 border border-slate-200 hover:border-primary transition-all text-center flex flex-col items-center gap-2 group",
                      formData.type === type.label && "border-primary bg-primary/5 ring-2 ring-primary/20"
                    )}
                  >
                    <div className={cn("p-2 rounded-lg group-hover:scale-110 transition-transform", type.bg, type.color)}>
                      <type.icon size={16} />
                    </div>
                    <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">{type.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </form>
    </motion.div>
  );
};


export default EventForm;
