import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authService } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Sparkles, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/store/useAuthStore";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();
  const setAuth = useAuthStore(state => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast({
        title: "Validation Error",
        description: "Please enter your credentials to proceed.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await authService.login({ email, password });
      
      // Set the token first so the interceptor can use it for subsequent calls
      const { setAuth, setToken } = useAuthStore.getState();
      setToken(response.access_token);
      
      const userData = await authService.getMe();
      setAuth(userData, response.access_token);
      
      toast({
        title: "Welcome Back",
        description: "Neural synchronization complete.",
      });
      navigate("/dashboard");
    } catch (error: any) {
      toast({
        title: "Authentication Failed",
        description: error.response?.data?.detail || error.message || "Invalid credentials. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
         <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
         <div className="absolute bottom-[0%] right-[-5%] w-[30rem] h-[30rem] bg-indigo-50 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center mb-10 space-y-4">
           <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-900 rounded-xl shadow-lg shadow-slate-200 mb-2">
              <Sparkles className="w-6 h-6 text-white" />
           </div>
           <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
              Next<span className="text-indigo-600">Aura</span>
           </h1>
           <p className="text-slate-500 font-medium">Neural marketing automation for modern teams.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-8">
            <div className="mb-8">
               <h2 className="text-xl font-bold text-slate-900">Sign in to Dashboard</h2>
               <p className="text-sm text-slate-500 mt-1">Welcome back! Please enter your details.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-slate-700">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 border-slate-200 focus:bg-white transition-all rounded-lg"
                  disabled={isLoading}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                   <Label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</Label>
                   <button type="button" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">Forgot?</button>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 border-slate-200 focus:bg-white transition-all rounded-lg"
                  disabled={isLoading}
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-slate-900 text-white hover:bg-black font-bold rounded-lg shadow-sm transition-all active:scale-[0.98] mt-2"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : "Sign in"}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2">
               <p className="text-sm text-slate-500">Don't have an account?</p>
               <Link 
                  to="/register"
                  className="text-sm font-bold text-indigo-600 hover:text-indigo-700 underline underline-offset-4"
               >
                  Sign up
               </Link>
            </div>
          </div>
          
          <div className="px-8 py-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2 justify-center">
             <ShieldCheck className="w-4 h-4 text-slate-400" />
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Neural Protection Active</p>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400 font-medium">
           © 2026 NextAura Systems. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
