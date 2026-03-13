import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Phone, Mail, MapPin, Clock, MessageSquare, FileText, MoreVertical, Plus } from "lucide-react";

const LeadDetail = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl font-black shadow-inner">
            JS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">John Smith</h1>
              <Badge variant="primary">New Lead</Badge>
            </div>
            <p className="text-slate-500 font-semibold flex items-center gap-2">
              <Clock size={14} /> Created 2 days ago
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" className="rounded-xl">
            <Phone size={18} className="mr-2" />
            Call
          </Button>
          <Button className="rounded-xl">
             <MessageSquare size={18} className="mr-2" />
             Message
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl">
             <MoreVertical size={20} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Customer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Mail size={16} className="text-slate-300" />
                  john.smith@example.com
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone</p>
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Phone size={16} className="text-slate-300" />
                  (555) 123-4567
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Address</p>
                <div className="flex items-start gap-2 text-sm font-semibold text-slate-900">
                  <MapPin size={16} className="text-slate-300 mt-0.5" />
                  456 Artisan Ln, <br />San Francisco, CA 94110
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Estimates</CardTitle>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Plus size={16} /></Button>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 rounded-xl border border-slate-100 flex items-center justify-between group hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-3">
                   <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><FileText size={18} /></div>
                   <div>
                     <p className="text-sm font-bold text-slate-900">EST-2024-001</p>
                     <p className="text-xs text-slate-500">$4,500.00</p>
                   </div>
                </div>
                <Badge variant="warning">Draft</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Activity Timeline */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
             <h3 className="text-xl font-black text-slate-900 tracking-tight">Activity Timeline</h3>
             <Button variant="secondary" size="sm" className="rounded-lg">Filter</Button>
           </div>
           
           <div className="space-y-6 relative ml-4">
             <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-slate-100" />
             
             <div className="relative pl-8">
               <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white" />
               <Card className="border-none shadow-sm">
                 <CardContent className="p-4">
                   <div className="flex items-center justify-between mb-2">
                     <p className="text-sm font-bold text-slate-900">New Estimate Created</p>
                     <span className="text-xs text-slate-400">Today, 2:45 PM</span>
                   </div>
                   <p className="text-sm text-slate-600">Drafted a new interior painting estimate for 3 bedrooms and living area.</p>
                   <div className="mt-3 flex gap-2">
                     <Button variant="secondary" size="sm" className="h-8 text-xs">View Estimate</Button>
                   </div>
                 </CardContent>
               </Card>
             </div>

             <div className="relative pl-8">
               <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white" />
               <Card className="border-none shadow-sm">
                 <CardContent className="p-4">
                   <div className="flex items-center justify-between mb-2">
                     <p className="text-sm font-bold text-slate-900">Call Success</p>
                     <span className="text-xs text-slate-400">Yesterday, 10:15 AM</span>
                   </div>
                   <p className="text-sm text-slate-600">Discussed paint types and timelines. Client prefers Sherwin Williams Cashmere finish.</p>
                 </CardContent>
               </Card>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
