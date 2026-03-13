import React from "react";
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent 
} from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { 
  Plus, 
  Search, 
  MessageSquare, 
  Phone, 
  Mail, 
  Video,
  Clock,
  User,
  MoreHorizontal,
  Paperclip,
  Send
} from "lucide-react";
import { cn } from "../utils/utils";

const chats = [
  { id: 1, name: "Robert Fox", lastMessage: "Can we start on Monday?", time: "10:30 AM", unread: 2, type: "Client" },
  { id: 2, name: "Team Alpha", lastMessage: "Prep work is done.", time: "9:45 AM", unread: 0, type: "Group" },
  { id: 3, name: "Sarah Johnson", lastMessage: "Sent the contract.", time: "Yesterday", unread: 0, type: "Client" },
];

const Communication = () => {
  return (
    <div className="h-[calc(100vh-180px)] flex gap-6 pb-6">
      {/* Sidebar - Chat List */}
      <div className="w-80 flex flex-col gap-4">
        <div className="bg-white/40 backdrop-blur-xl p-4 rounded-3xl border border-white shadow-premium">
           <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">Messages</h2>
              <Button size="icon" variant="ghost" className="rounded-xl"><Plus size={18} /></Button>
           </div>
           <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                placeholder="Search chats..." 
                className="w-full pl-9 py-2 bg-slate-100/50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all"
              />
           </div>
           
           <div className="space-y-2 overflow-y-auto max-h-[calc(100vh-400px)] custom-scrollbar">
              {chats.map(chat => (
                <div key={chat.id} className={cn(
                  "p-3 rounded-2xl flex items-center gap-3 cursor-pointer transition-all",
                  chat.id === 1 ? "bg-white shadow-sm border border-slate-100" : "hover:bg-white/50"
                )}>
                  <div className="w-12 h-12 rounded-xl bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                    {chat.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                       <p className="text-sm font-black text-slate-900 truncate">{chat.name}</p>
                       <span className="text-[10px] text-slate-400 font-bold">{chat.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 truncate">{chat.lastMessage}</p>
                  </div>
                  {chat.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center">
                      {chat.unread}
                    </div>
                  )}
                </div>
              ))}
           </div>
        </div>
        
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-3xl text-white shadow-premium relative overflow-hidden">
           <Video className="absolute -bottom-4 -right-4 opacity-10" size={100} />
           <p className="text-xs font-black opacity-60 uppercase tracking-widest italic">Upcoming Call</p>
           <h3 className="text-lg font-black mt-2">Client Meeting</h3>
           <p className="text-xs font-bold text-slate-400 mt-1">Today @ 2:00 PM</p>
           <Button className="w-full mt-4 bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-black text-xs">JOIN SESSION</Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white/40 backdrop-blur-xl rounded-3xl border border-white shadow-premium overflow-hidden">
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-slate-100/50 bg-white/60 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center font-black">RF</div>
              <div>
                 <h2 className="text-sm font-black text-slate-900">Robert Fox</h2>
                 <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   Online Now
                 </p>
              </div>
           </div>
           <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-xl text-slate-400"><Phone size={18} /></Button>
              <Button variant="ghost" size="icon" className="rounded-xl text-slate-400"><Video size={18} /></Button>
              <div className="w-px h-6 bg-slate-100 mx-1" />
              <Button variant="ghost" size="icon" className="rounded-xl text-slate-400"><MoreHorizontal size={18} /></Button>
           </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar">
           <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-lg bg-slate-200 flex-shrink-0" />
              <div className="space-y-1">
                 <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none border border-slate-200/50">
                    <p className="text-sm font-semibold text-slate-700 leading-relaxed">Hi there! Hope you're doing well. I wanted to follow up on the exterior painting estimate for the Beverly Hills villa.</p>
                 </div>
                 <p className="text-[10px] font-bold text-slate-400 pl-1 uppercase tracking-widest">10:00 AM</p>
              </div>
           </div>

           <div className="flex gap-3 max-w-[80%] flex-row-reverse ml-auto">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex-shrink-0" />
              <div className="space-y-1">
                 <div className="bg-primary p-4 rounded-2xl rounded-tr-none text-white shadow-md shadow-primary/20">
                    <p className="text-sm font-semibold leading-relaxed">Hi Robert! Yes, we've finalized it. Can we start on Monday morning at 8 AM?</p>
                 </div>
                 <p className="text-[10px] font-bold text-slate-400 pr-1 uppercase tracking-widest text-right">10:15 AM</p>
              </div>
           </div>

           <div className="flex gap-3 max-w-[80%]">
              <div className="w-8 h-8 rounded-lg bg-slate-200 flex-shrink-0" />
              <div className="space-y-1">
                 <div className="bg-slate-100 p-4 rounded-2xl rounded-tl-none border border-slate-200/50">
                    <p className="text-sm font-semibold text-slate-700 leading-relaxed">That works perfectly for us. See you then!</p>
                 </div>
                 <p className="text-[10px] font-bold text-slate-400 pl-1 uppercase tracking-widest">10:30 AM</p>
              </div>
           </div>
        </div>

        {/* Chat Input */}
        <div className="p-6 bg-white/60 border-t border-slate-100/50">
           <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                 <button className="text-slate-300 hover:text-slate-500 transition-colors"><Paperclip size={20} /></button>
              </div>
              <input 
                 placeholder="Type your message here..." 
                 className="w-full pl-14 pr-24 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-primary/20 transition-all font-semibold text-slate-700"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                 <Button className="h-10 px-5 rounded-xl shadow-lg shadow-primary/20 font-black text-xs uppercase tracking-tight">
                    Send Message
                    <Send size={14} className="ml-2" />
                 </Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;
