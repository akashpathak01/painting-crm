import React from "react";
import PipelineBoard from "../components/pipeline/PipelineBoard";
import { Button } from "../components/ui/Button";
import { Plus, Filter, Search } from "lucide-react";
import { Input } from "../components/ui/Input";

const Pipeline = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Sales Pipeline</h1>
          <p className="text-slate-500 font-semibold mt-1">Visualize and manage your sales stages.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <Input placeholder="Search deals..." className="pl-10" />
          </div>
          <Button variant="secondary" className="rounded-xl">
            <Filter size={18} className="mr-2" />
            Filter
          </Button>
          <Button 
            className="rounded-xl"
            onClick={() => alert("Launching deal creation wizard...")}
          >
            <Plus size={18} className="mr-2" />
            Add Deal
          </Button>
        </div>
      </div>
      
      <PipelineBoard />
    </div>
  );
};

export default Pipeline;
