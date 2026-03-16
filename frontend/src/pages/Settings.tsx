import { useState } from "react";
import DashboardLayout from "@/layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  User, 
  Settings as SettingsIcon, 
  Bell, 
  Shield, 
  CreditCard, 
  Save,
  LogOut,
  Mail,
  Activity,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Globe
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatBadge } from "@/components/ui/StatBadge";
import { useAuthStore } from "@/store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { PageHeader } from "@/components/ui/PageHeader";
import { cn } from "@/lib/utils";

const Settings = () => {
  const { toast } = useToast();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");
  
  const [displayName, setDisplayName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  const handleSave = () => {
    toast({ 
      title: "Settings Saved", 
      description: "Your preferences have been updated successfully.",
    });
  };

  const handleSignOut = () => {
    logout();
    navigate("/login");
    toast({
      title: "Logged Out",
      description: "Successfully terminated secure session."
    });
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "account", label: "Preferences", icon: SettingsIcon },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
        <PageHeader 
          title="Settings"
          description="Manage your account preferences, billing, and security settings."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-2 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold text-sm transition-all",
                    activeTab === tab.id 
                      ? "bg-slate-900 text-white shadow-md shadow-slate-200" 
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
            
            <Button variant="ghost" onClick={handleSignOut} className="w-full justify-start text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-bold text-sm gap-3 px-6 py-6 rounded-xl border border-transparent hover:border-rose-100 transition-all">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-9">
            {activeTab === "profile" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-8 border-b border-slate-100 bg-slate-50/30">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      <div className="relative group cursor-pointer">
                        <Avatar className="w-24 h-24 border-4 border-white shadow-xl">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.id || 'aura'}`} />
                          <AvatarFallback className="bg-slate-200 text-slate-500 font-bold">
                            {user?.name?.substring(0, 2).toUpperCase() || user?.email?.substring(0, 2).toUpperCase() || "AI"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute inset-0 bg-black/40 text-white rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-[10px] font-bold uppercase tracking-widest">
                           Change
                        </div>
                      </div>
                      <div className="text-center md:text-left">
                        <h3 className="text-2xl font-bold text-slate-900">{user?.name || email.split('@')[0]}</h3>
                        <p className="text-sm text-slate-500 font-medium">Platform User</p>
                        <div className="flex gap-2 mt-4 justify-center md:justify-start">
                           <StatBadge variant="success" label="Active" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-slate-700">Display Name</Label>
                        <Input 
                          value={displayName} 
                          onChange={(e) => setDisplayName(e.target.value)}
                          className="h-11 border-slate-200 rounded-lg font-medium" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-slate-700">Email Address</Label>
                        <Input 
                          value={email} 
                          onChange={(e) => setEmail(e.target.value)}
                          className="h-11 border-slate-200 rounded-lg font-medium" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-slate-700">Job Title</Label>
                        <Input placeholder="e.g. Marketing Director" className="h-11 border-slate-200 rounded-lg font-medium" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-sm font-semibold text-slate-700">Location</Label>
                        <Input placeholder="e.g. New York, NY" className="h-11 border-slate-200 rounded-lg font-medium" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                    <Button onClick={handleSave} className="bg-slate-900 text-white font-bold h-11 px-8 rounded-lg shadow-sm">
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 border border-indigo-100">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">Account Security</h4>
                      <p className="text-xs text-slate-500 font-medium">Protect your workspace with modern security protocols.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <Smartphone className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-sm font-bold text-slate-800">Two-factor Authentication</p>
                          <p className="text-xs text-slate-500 font-medium">Secure your account with an extra layer of protection.</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-4">
                        <Globe className="w-5 h-5 text-slate-400" />
                        <div>
                          <p className="text-sm font-bold text-slate-800">Global Privacy Session</p>
                          <p className="text-xs text-slate-500 font-medium">Automatically log out from other devices after 24h.</p>
                        </div>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "billing" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="bg-slate-900 rounded-2xl p-10 text-white flex flex-col md:flex-row justify-between items-center gap-10 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                     <CreditCard className="w-48 h-48" />
                  </div>
                  <div className="space-y-4 relative z-10 w-full text-center md:text-left">
                    <StatBadge variant="neutral" label="Neural Plus Active" className="bg-white/10 text-white border-white/20 mb-2" />
                    <h3 className="text-6xl font-black tracking-tight">$149<span className="text-base font-bold text-slate-500 ml-4">/mo</span></h3>
                    <div className="flex items-center gap-2 justify-center md:justify-start">
                       <Activity className="w-4 h-4 text-emerald-400" />
                       <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Status: Perfect Alignment</p>
                    </div>
                  </div>
                  <div className="flex gap-4 relative z-10 w-full md:w-auto">
                    <Button className="flex-1 md:flex-none h-12 bg-white text-slate-900 border-none font-bold px-8 rounded-xl">Scale Up</Button>
                    <Button variant="outline" className="flex-1 md:flex-none h-12 border-white/20 text-white hover:bg-white/10 font-bold px-8 rounded-xl">Invoices</Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-100 rounded-xl border border-slate-200">
                        <CreditCard className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Payment Method</p>
                        <p className="text-xs font-medium text-slate-500">Visa ending in 9801</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full h-10 border-slate-200 font-bold text-xs uppercase tracking-widest">Update Card</Button>
                  </div>
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-100 rounded-xl border border-slate-200">
                        <Mail className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Billing Identity</p>
                        <p className="text-xs font-medium text-slate-500">{user?.email}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full h-10 border-slate-200 font-bold text-xs uppercase tracking-widest">Update Address</Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
