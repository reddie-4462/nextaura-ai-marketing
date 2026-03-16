import { 
  Bell, 
  Search, 
  Menu,
  Sparkles,
  Command
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "./ui/dropdown-menu";
import { useAuthStore } from "@/store/useAuthStore";
import { useUIStore } from "@/store/useUIStore";

const Topbar = () => {
  const { user } = useAuthStore();
  const { toggleSidebar } = useUIStore();

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4 flex-1">
        <Button 
          variant="ghost" 
          size="icon" 
          className="lg:hidden text-slate-500" 
          onClick={toggleSidebar}
        >
          <Menu className="w-5 h-5" />
        </Button>
        <div className="relative max-w-md w-full hidden md:block group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
          <Input 
            placeholder="Search everything..." 
            className="pl-10 h-10 border-slate-200 bg-slate-50 focus:bg-white focus:border-slate-400 focus:ring-0 transition-all rounded-lg text-sm"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 border border-slate-200 rounded text-[10px] font-bold text-slate-400 bg-white shadow-sm pointer-events-none">
            <Command className="w-2.5 h-2.5" /> K
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-1.5 mr-4 px-3 py-1.5 bg-indigo-50 rounded-lg border border-indigo-100">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span className="text-xs font-semibold text-indigo-700">Pro AI active</span>
        </div>
        
        <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-900 rounded-lg relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full"></span>
        </Button>
        
        <div className="h-6 w-px bg-slate-200 mx-2 invisible sm:visible" />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-lg p-0 border border-slate-200 hover:border-slate-300">
              <Avatar className="h-8 w-8 rounded-md">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback className="rounded-md bg-slate-100 text-slate-900 font-bold text-xs uppercase">
                  {user?.name?.charAt(0) || "U"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 mt-2" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-semibold leading-none text-slate-900">{user?.name}</p>
                <p className="text-xs leading-none text-slate-500">{user?.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-sm py-2 group cursor-pointer focus:bg-slate-50">
              Profile Interface
            </DropdownMenuItem>
            <DropdownMenuItem className="text-sm py-2 group cursor-pointer focus:bg-slate-50">
              Neural Credentials
            </DropdownMenuItem>
            <DropdownMenuItem className="text-sm py-2 group cursor-pointer focus:bg-slate-50">
              Operational History
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-sm py-2 font-medium text-rose-600 focus:bg-rose-50 group cursor-pointer">
              Eject Session
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default Topbar;
