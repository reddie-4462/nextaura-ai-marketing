import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MoveLeft, Sparkles } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 relative overflow-hidden font-sans">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
         <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="text-center relative z-10 space-y-10 animate-in fade-in duration-700 max-w-lg px-6">
        <div className="space-y-2">
           <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-xl border border-slate-100 mb-4">
              <Sparkles className="w-8 h-8 text-indigo-600" />
           </div>
           <h1 className="text-9xl font-black text-slate-900 tracking-tighter opacity-10">404</h1>
           <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Page Not Found</h2>
           <p className="text-slate-500 font-medium leading-relaxed">
             We couldn't find the page you're looking for. It might have been moved or doesn't exist.
           </p>
        </div>

        <div className="pt-4">
          <Link to="/dashboard">
            <Button className="h-12 bg-slate-900 text-white hover:bg-black font-bold px-8 rounded-xl shadow-lg shadow-slate-200">
               <MoveLeft className="w-4 h-4 mr-2" />
               Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
