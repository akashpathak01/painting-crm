import React from "react";
import { motion } from "framer-motion";
import { 
  X, 
  Save, 
  Megaphone, 
  Target, 
  DollarSign, 
  Globe, 
  Mail, 
  Facebook, 
  ChevronLeft,
  Calendar
} from "lucide-react";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { cn } from "../../utils/utils";

const CampaignForm = ({ onBack }) => {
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
          Back to Marketing
        </button>
        <div className="flex items-center gap-3">
          <Button variant="ghost" onClick={onBack} className="rounded-xl font-bold">Cancel</Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20 px-8 font-black">
            <Save size={18} className="mr-2" />
            LAUNCH CAMPAIGN
          </Button>
        </div>
      </div>

      <Card className="border-none shadow-premium bg-white/60 backdrop-blur-xl shrink-0">
        <CardHeader className="border-b border-slate-100/50 pb-6 text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4 shadow-inner">
             <Megaphone size={32} />
          </div>
          <CardTitle className="text-2xl font-black text-slate-900 italic">
            New Marketing Campaign
          </CardTitle>
          <p className="text-slate-500 font-semibold mt-1">Define your campaign parameters and goals.</p>
        </CardHeader>
        <CardContent className="pt-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
               <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Campaign Name</label>
                <div className="relative">
                  <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input placeholder="e.g. Summer Exterior Blitz" className="pl-10 h-12 bg-white/50" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Daily Budget</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input type="number" placeholder="50.00" className="pl-10 h-12 bg-white/50" />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Campaign Duration</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input placeholder="Select Date Range" className="pl-10 h-12 bg-white/50" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Campaign Goal</label>
                <select className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white/50 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                  <option>Lead Generation</option>
                  <option>Brand Awareness</option>
                  <option>Re-engagement</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Select Channel</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Google Ads', icon: Globe, color: 'text-blue-500' },
                { label: 'Facebook', icon: Facebook, color: 'text-indigo-600' },
                { label: 'Email', icon: Mail, color: 'text-rose-500' },
                { label: 'Instagram', icon: Facebook, color: 'text-pink-600' }
              ].map(channel => (
                <button 
                  key={channel.label}
                  className="p-4 rounded-2xl bg-white/50 border border-slate-200 hover:border-primary hover:bg-white transition-all text-center flex flex-col items-center gap-3 group"
                >
                  <div className={cn("p-3 rounded-xl bg-slate-50 ring-1 ring-slate-100 group-hover:scale-110 transition-transform", channel.color)}>
                    <channel.icon size={20} />
                  </div>
                  <span className="text-xs font-black text-slate-900 uppercase tracking-tight">{channel.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-primary/5 border border-primary/10 relative overflow-hidden">
             <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                   <Target size={20} />
                </div>
                <div>
                   <h4 className="text-sm font-black text-slate-900 tracking-tight">AI Optimizations Enabled</h4>
                   <p className="text-[11px] font-bold text-slate-500 mt-1 leading-relaxed">
                     Our smart engine will automatically adjust bidding strategies based on your historical conversion data to maximize ROI.
                   </p>
                </div>
             </div>
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CampaignForm;
