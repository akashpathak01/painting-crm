import React from "react";
import LeadTable from "../components/leads/LeadTable";

const Leads = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Leads Management</h1>
        <p className="text-slate-500 font-semibold mt-1">Track and manage your incoming potential customers.</p>
      </div>
      
      <LeadTable />
    </div>
  );
};

export default Leads;
