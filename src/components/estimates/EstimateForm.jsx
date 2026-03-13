import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../ui/Card";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { 
  Calculator, 
  Send, 
  FileDown, 
  FileText, 
  ChevronLeft,
  DollarSign,
  Layers,
  Maximize2
} from "lucide-react";
import { motion } from "framer-motion";

const EstimateForm = ({ onBack, onSave }) => {
  const [formData, setFormData] = useState({
    customer: "",
    address: "",
    area: "",
    paintType: "Premium Latex",
    laborCost: "",
    materialCost: "",
    totalPrice: 0
  });

  useEffect(() => {
    const labor = parseFloat(formData.laborCost) || 0;
    const material = parseFloat(formData.materialCost) || 0;
    setFormData(prev => ({ ...prev, totalPrice: labor + material }));
  }, [formData.laborCost, formData.materialCost]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto"
    >
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="text-slate-500 hover:text-slate-900 font-bold">
          <ChevronLeft size={18} className="mr-1" />
          Back to Estimates
        </Button>
      </div>

      <Card className="border-none shadow-premium overflow-hidden bg-white/40 backdrop-blur-xl">
        <CardHeader className="bg-slate-900 text-white p-8">
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="text-2xl font-black">Generate New Estimate</CardTitle>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Professional Coating Proposal</p>
            </div>
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/20">
              <Calculator size={24} />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Client Name</label>
                <Input 
                  name="customer"
                  placeholder="e.g. Michael Scott" 
                  value={formData.customer}
                  onChange={handleChange}
                  className="h-12 bg-white/50 border-slate-200 focus:border-primary rounded-xl font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Job Address</label>
                <Input 
                  name="address"
                  placeholder="e.g. 1725 Slough Avenue, Scranton, PA" 
                  value={formData.address}
                  onChange={handleChange}
                  className="h-12 bg-white/50 border-slate-200 focus:border-primary rounded-xl font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Area (sq ft)</label>
                  <div className="relative">
                    <Input 
                      name="area"
                      type="number"
                      placeholder="2,500" 
                      value={formData.area}
                      onChange={handleChange}
                      className="h-12 pl-10 bg-white/50 border-slate-200 focus:border-primary rounded-xl font-bold"
                    />
                    <Maximize2 size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Paint Type</label>
                  <select 
                    name="paintType"
                    value={formData.paintType}
                    onChange={handleChange}
                    className="w-full h-12 px-4 bg-white/50 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 outline-none focus:ring-2 focus:ring-primary/20"
                  >
                    <option>Premium Latex</option>
                    <option>Oil Based</option>
                    <option>Eco-Friendly</option>
                    <option>Varnish/Stain</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-6 p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
               <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Cost Breakdown</h3>
               <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Labor Cost ($)</label>
                    <div className="relative">
                      <Input 
                        name="laborCost"
                        type="number"
                        placeholder="0.00" 
                        value={formData.laborCost}
                        onChange={handleChange}
                        className="h-12 pl-10 bg-white border-slate-200 focus:border-primary rounded-xl font-black text-slate-900"
                      />
                      <DollarSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Material Cost ($)</label>
                    <div className="relative">
                      <Input 
                        name="materialCost"
                        type="number"
                        placeholder="0.00" 
                        value={formData.materialCost}
                        onChange={handleChange}
                        className="h-12 pl-10 bg-white border-slate-200 focus:border-primary rounded-xl font-black text-slate-900"
                      />
                      <DollarSign size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
               </div>

               <div className="pt-6 mt-6 border-t border-slate-200">
                 <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Estimated Price</p>
                      <h3 className="text-4xl font-black text-slate-900 italic mt-1 font-serif tracking-tighter">
                        ${formData.totalPrice.toLocaleString()}
                      </h3>
                    </div>
                    <div className="text-right">
                       <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Margin: 42%</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-slate-100">
            <Button 
              variant="secondary" 
              className="h-14 rounded-xl border-slate-200 font-black text-xs uppercase tracking-widest"
              onClick={() => alert("Draft saved successfully!")}
            >
              <FileText size={18} className="mr-2" />
              Save as Draft
            </Button>
            <Button 
              variant="secondary" 
              className="h-14 rounded-xl border-slate-200 font-black text-xs uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all"
              onClick={() => alert("Generating PDF for download...")}
            >
              <FileDown size={18} className="mr-2" />
              Download PDF
            </Button>
            <Button 
              className="h-14 rounded-xl shadow-xl shadow-primary/20 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              onClick={() => alert(`Proposal for ${formData.customer || 'Client'} has been sent!`)}
            >
              Generate & Send Quote
              <Send size={18} />
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <p className="text-center mt-6 text-xs font-semibold text-slate-400 italic">
        * This estimate is valid for 30 days from the date of generation.
      </p>
    </motion.div>
  );
};

export default EstimateForm;
