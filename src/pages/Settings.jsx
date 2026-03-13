import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Settings as SettingsIcon, Building2, Bell, Shield, Smartphone, PenTool } from "lucide-react";

const Settings = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 font-semibold mt-1">Configure your company profile and application preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-1 space-y-2">
          <Button variant="primary" className="w-full justify-start rounded-xl">
            <Building2 size={18} className="mr-3" />
            Company Profile
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl text-slate-500">
            <Bell size={18} className="mr-3" />
            Notifications
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl text-slate-500">
            <Smartphone size={18} className="mr-3" />
            Integrations
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl text-slate-500">
            <Shield size={18} className="mr-3" />
            Security
          </Button>
          <Button variant="ghost" className="w-full justify-start rounded-xl text-slate-500">
            <PenTool size={18} className="mr-3" />
            Estimate Templates
          </Button>
        </div>

        <div className="md:col-span-3 space-y-8">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>This information will be displayed on your estimates and invoices.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Company Name" defaultValue="Brush & Canvas Painting Co." />
                <Input label="Company Email" defaultValue="hello@brushandcanvas.com" />
                <Input label="Phone Number" defaultValue="(555) 123-4567" />
                <Input label="Website" defaultValue="https://brushandcanvas.com" />
              </div>
              <Input label="Business Address" defaultValue="123 Artisan Way, San Francisco, CA 94103" />
            </CardContent>
            <CardFooter className="justify-end bg-slate-50/50 py-4">
              <Button>Save Changes</Button>
            </CardFooter>
          </Card>

          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Branding</CardTitle>
              <CardDescription>Upload your company logo and choose your brand colors.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-300">
                   Logo
                </div>
                <div className="space-y-2">
                  <Button variant="secondary" size="sm" className="rounded-lg">Upload New Logo</Button>
                  <p className="text-xs text-slate-500">PNG, JPG or SVG. Max 2MB.</p>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-sm font-semibold text-slate-700">Brand Color</label>
                <div className="flex gap-3">
                  {["#2563eb", "#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#f43f5e"].map(color => (
                    <button 
                      key={color} 
                      className="w-10 h-10 rounded-full border-4 border-white shadow-sm ring-1 ring-slate-100" 
                      style={{ backgroundColor: color }}
                    />
                  ))}
                  <button className="w-10 h-10 rounded-full border-4 border-white shadow-sm ring-1 ring-slate-100 bg-slate-100 flex items-center justify-center text-slate-400">
                    +
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;
