import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Paintbrush, ArrowRight, ShieldCheck, UserCircle, Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    
    const success = login(email, password);
    if (success) {
      if (email === 'owner@paintcrm.com') navigate('/owner/dashboard');
      else if (email === 'sales@paintcrm.com') navigate('/sales/dashboard');
      else if (email === 'staff@paintcrm.com') navigate('/operations/dashboard');
      else navigate('/');
    } else {
      alert("Invalid credentials. Please use the demo buttons below.");
    }
  };

  const fillDemo = (role) => {
    if (role === 'Owner') {
      setEmail('owner@paintcrm.com');
      setPassword('123456');
    } else if (role === 'Sales') {
      setEmail('sales@paintcrm.com');
      setPassword('123456');
    } else if (role === 'Staff') {
      setEmail('staff@paintcrm.com');
      setPassword('123456');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-indigo-100 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[480px]"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-primary/40 mb-4 animate-float">
            <Paintbrush size={32} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Paint<span className="text-primary">CRM</span></h1>
          <p className="text-slate-500 font-semibold mt-2 text-center">Premium multi-role painting management platform.</p>
        </div>

        <Card className="border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden">
          <CardHeader className="text-center pt-8">
            <CardTitle className="text-2xl font-black text-slate-900">Sign In</CardTitle>
            <CardDescription className="text-base">Experience the multi-role dashboard workflow</CardDescription>
          </CardHeader>
          <CardContent className="px-8 mt-4 pb-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Input 
                  label="Email Address" 
                  placeholder="alex@brushandcanvas.com" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Password</label>
                  <a href="#" className="text-xs font-bold text-primary hover:underline">Forgot?</a>
                </div>
                <Input 
                  placeholder="••••••••" 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              
              <Button type="submit" className="w-full h-12 text-base rounded-2xl group">
                Sign In
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            <div className="relative w-full text-center py-8">
              <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-100" />
              <span className="relative z-10 bg-white px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Quick Access Demo Roles</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Button 
                variant="secondary" 
                type="button"
                className="flex-col h-24 gap-2 rounded-xl border-slate-100 hover:border-blue-600/30 hover:bg-blue-50 group transition-all"
                onClick={() => fillDemo("Owner")}
              >
                <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                  <ShieldCheck size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-slate-900">Owner</span>
              </Button>
              <Button 
                variant="secondary" 
                type="button"
                className="flex-col h-24 gap-2 rounded-xl border-slate-100 hover:border-indigo-600/30 hover:bg-indigo-50 group transition-all"
                onClick={() => fillDemo("Sales")}
              >
                <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                  <UserCircle size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-slate-900">Sales</span>
              </Button>
              <Button 
                variant="secondary" 
                type="button"
                className="flex-col h-24 gap-2 rounded-xl border-slate-100 hover:border-emerald-600/30 hover:bg-emerald-50 group transition-all"
                onClick={() => fillDemo("Staff")}
              >
                <div className="p-2 bg-slate-100 text-slate-500 rounded-lg group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                  <Briefcase size={20} />
                </div>
                <span className="text-[10px] font-black uppercase text-slate-500 group-hover:text-slate-900">Staff</span>
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <p className="text-center mt-8 text-sm text-slate-500 font-semibold">
          Secure, role-based access for your whole crew.
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
