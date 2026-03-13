import React, { useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { 
  Plus, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  MapPin, 
  User, 
  Calendar as CalendarIcon,
  Video,
  Paintbrush,
  Phone,
  Menu,
  X
} from "lucide-react";
import { cn } from "../utils/utils";

import EventForm from "../components/calendar/EventForm";

const eventsData = [
  { id: "1", title: "Site Visit: John Smith", start: "2026-03-14T10:00:00", end: "2026-03-14T11:30:00", type: "visit", color: "#2563eb" },
  { id: "2", title: "Estimate: Sarah Johnson", start: "2026-03-15T14:00:00", end: "2026-03-15T15:30:00", type: "estimate", color: "#4f46e5" },
  { id: "3", title: "Job Start: Michael Brown", start: "2026-03-16", type: "job", color: "#06b6d4" },
  { id: "4", title: "Team Meeting", start: "2026-03-13T09:00:00", end: "2026-03-13T10:00:00", type: "internal", color: "#f59e0b" },
];

const upcomingEvents = [
  { id: "1", title: "Interior Prep - Fox Villa", time: "Today, 2:00 PM", type: "visit", icon: <Paintbrush size={14} /> },
  { id: "2", title: "Sales Meeting - Q1", time: "Tomorrow, 9:00 AM", type: "internal", icon: <Video size={14} /> },
  { id: "3", title: "Exterior Review - Oak St", time: "Monday, 11:30 AM", type: "visit", icon: <MapPin size={14} /> },
];

const CalendarPage = () => {
  const calendarRef = useRef(null);
  const [showEventForm, setShowEventForm] = React.useState(false);
  const [currentMonth, setCurrentMonth] = React.useState("March 2026");
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [events, setEvents] = React.useState([]);

  React.useEffect(() => {
    const loadEvents = () => {
      const savedEvents = JSON.parse(localStorage.getItem("calendarEvents") || "[]");
      // Create unique events from static and saved data
      const allEvents = [...eventsData];
      savedEvents.forEach(saved => {
        if (!allEvents.find(e => e.id === saved.id)) {
          allEvents.push(saved);
        }
      });
      setEvents(allEvents);
    };

    loadEvents();
  }, [showEventForm]);

  const handlePrev = () => {
    const api = calendarRef.current.getApi();
    api.prev();
    setCurrentMonth(api.view.title);
  };

  const handleNext = () => {
    const api = calendarRef.current.getApi();
    api.next();
    setCurrentMonth(api.view.title);
  };

  const handleToday = () => {
    const api = calendarRef.current.getApi();
    api.today();
    setCurrentMonth(api.view.title);
  };

  if (showEventForm) {
    return <EventForm onBack={() => setShowEventForm(false)} />;
  }

  const renderEventContent = (eventInfo) => {
    return (
      <div className="flex items-center gap-1.5 px-2 py-0.5 overflow-hidden text-white rounded-md h-full w-full" style={{ backgroundColor: eventInfo.event.backgroundColor }}>
        <div className="w-1.5 h-1.5 rounded-full shrink-0 bg-white" />
        <span className="truncate font-bold text-[10px] uppercase tracking-tight">{eventInfo.event.title}</span>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">System Calendar</h1>
          <p className="text-slate-500 font-semibold mt-1">Global schedule overview across all departments.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button 
            variant="secondary" 
            className="h-11 rounded-xl font-bold bg-white border-slate-200 w-full sm:w-auto"
            onClick={handleToday}
          >
            Today
          </Button>
          <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm h-11 w-full sm:w-auto">
             <button 
               onClick={handlePrev}
               className="p-2.5 hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors flex-1 sm:flex-none"
             >
               <ChevronLeft size={20} />
             </button>
             <div className="px-4 font-black text-[10px] uppercase tracking-widest text-slate-700 border-x border-slate-100 flex-1 text-center truncate">{currentMonth}</div>
             <button 
               onClick={handleNext}
               className="p-2.5 hover:bg-slate-50 text-slate-400 hover:text-slate-900 transition-colors flex-1 sm:flex-none"
             >
               <ChevronRight size={20} />
             </button>
          </div>
          <Button 
            className="h-11 rounded-xl shadow-lg shadow-primary/20 font-bold px-6 w-full sm:w-auto"
            onClick={() => setShowEventForm(true)}
          >
            <Plus size={18} className="mr-2" />
            Add Event
          </Button>
          <Button 
            variant="outline"
            className="lg:hidden h-11 w-11 p-0 rounded-xl"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar Sidebar */}
        <div className={cn("space-y-6 lg:block", isSidebarOpen ? "block" : "hidden")}>
           <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl">
              <CardContent className="p-6">
                 <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest italic mb-6">Upcoming Schedule</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                    {upcomingEvents.map(event => (
                      <div key={event.id} className="flex gap-4 group cursor-pointer">
                         <div className={cn(
                           "w-10 h-10 rounded-xl flex items-center justify-center shadow-sm border transition-all group-hover:scale-110",
                           event.type === 'visit' ? "bg-blue-50 text-blue-600 border-blue-100" :
                           event.type === 'job' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
                           "bg-amber-50 text-amber-600 border-amber-100"
                         )}>
                           {event.icon}
                         </div>
                         <div className="flex-1 min-w-0">
                            <p className="text-sm font-black text-slate-900 truncate group-hover:text-primary transition-colors">{event.title}</p>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 mt-1 uppercase">
                               <Clock size={10} />
                               {event.time}
                            </div>
                         </div>
                      </div>
                    ))}
                 </div>
                 <Button variant="ghost" className="w-full mt-8 rounded-xl font-bold text-xs text-slate-400 hover:text-primary">
                   VIEW ALL APPOINTMENTS
                 </Button>
              </CardContent>
           </Card>

           <Card className="border-none shadow-premium bg-slate-900 text-white p-6 relative overflow-hidden">
              <div className="relative z-10">
                 <h3 className="text-xs font-black opacity-60 uppercase tracking-widest italic mb-4">Quick Stats</h3>
                 <div className="space-y-4">
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-bold opacity-60">Jobs This Week</span>
                       <span className="text-sm font-black">24</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-bold opacity-60">Site Visits</span>
                       <span className="text-sm font-black">12</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-xs font-bold opacity-60">Crew Capacity</span>
                       <span className="text-sm font-black text-emerald-400">85%</span>
                    </div>
                 </div>
              </div>
              <CalendarIcon className="absolute -bottom-4 -right-4 opacity-10" size={100} />
           </Card>
        </div>

        {/* Calendar Body */}
        <Card className="border-none shadow-premium overflow-hidden bg-white/40 backdrop-blur-xl">
          <CardContent className="p-4 md:p-8">
            <div className="calendar-container overflow-x-auto">
              <div className="min-w-[600px]">
                <FullCalendar
                  ref={calendarRef}
                  plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                  initialView="dayGridMonth"
                  headerToolbar={false}
                  events={events}
                  height="auto"
                  editable={true}
                  selectable={true}
                  selectMirror={true}
                  dayMaxEvents={true}
                  eventContent={renderEventContent}
                  eventClassNames="rounded-lg border-none shadow-sm cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>



      <style>{`
        .fc {
          --fc-border-color: #f1f5f9;
          --fc-today-bg-color: #f8fafc;
          font-family: inherit;
        }
        .fc-col-header-cell {
          padding: 16px 0 !important;
          background: #f8fafc;
          border-radius: 12px;
        }
        .fc-col-header-cell-cushion {
          font-size: 10px;
          font-weight: 900;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          text-decoration: none !important;
        }
        .fc-daygrid-day-number {
          font-size: 13px;
          font-weight: 800;
          color: #64748b;
          padding: 12px !important;
          text-decoration: none !important;
        }
        .fc-day-today .fc-daygrid-day-number {
           color: #2563eb;
           background: #eff6ff;
           border-radius: 8px;
           margin: 8px;
           width: 28px;
           height: 28px;
           display: flex;
           align-items: center;
           justify-content: center;
        }
        .fc-daygrid-event-h-horizontal {
           margin: 2px 4px !important;
        }
        .fc-scrollgrid {
           border: none !important;
        }
        .fc-theme-standard td, .fc-theme-standard th {
           border: 1px solid #f1f5f9 !important;
        }
        .fc-day-other {
           background-color: #fafafa;
           opacity: 0.3;
        }
      `}</style>
    </div>
  );
};

export default CalendarPage;
