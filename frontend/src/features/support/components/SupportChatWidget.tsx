import { useState, useEffect, useRef } from "react";
import { supportService } from "@/services/api";
import { 
  Bot, 
  Send, 
  Loader2, 
  Trash2, 
  User,
  MoreVertical,
  Minus,
  Zap,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { toast as hotToast } from "react-hot-toast";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SupportChatWidget = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "Establishing secure link... How can I assist with your strategy today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: "user", content: input };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput("");
    setIsLoading(true);

    try {
      const response = await supportService.chatSupport({ 
        message: currentInput,
        history: messages.slice(-10) 
      });

      const aiMsg: ChatMessage = { role: "assistant", content: response.reply };
      setMessages(prev => [...prev, aiMsg]);
      hotToast.success("Response generated");
    } catch (error) {
      toast({ title: "Neural Link Disrupted", description: "Failed to receive AI response.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ role: "assistant", content: "Memory purged. Ready for new inquiries." }]);
    toast({ title: "History Purged", description: "Chat memory has been cleared." });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-700">
      <PageHeader 
        title="Neural Consulting"
        description="Interact with specialized Aura agents for multi-vector strategy optimization."
        actions={
          <Button 
            variant="ghost" 
            onClick={clearChat}
            className="text-slate-400 hover:text-rose-600 transition-colors font-bold text-[10px] uppercase tracking-widest"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Purge Session
          </Button>
        }
      />

      <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-[750px] premium-card">
        {/* Chat Header */}
        <div className="px-8 py-5 bg-slate-900 text-white flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />
              <Avatar className="w-12 h-12 border-2 border-slate-800 relative">
                <AvatarImage src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?w=100&h=100&fit=crop" />
                <AvatarFallback>AZ</AvatarFallback>
              </Avatar>
              <div className="absolute bottom-1 right-1 w-3 h-3 bg-emerald-500 border-2 border-slate-900 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-black tracking-tight">Aura Zero</h4>
                <div className="px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[8px] font-black text-indigo-400 uppercase tracking-widest">Master Node</div>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-0.5">Neural Strategy Consultant</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="hidden sm:flex flex-col items-end mr-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Network</span>
                <span className="text-[10px] font-bold text-emerald-400">Stable</span>
             </div>
            <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:bg-white/5 rounded-xl transition-all">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Message Area */}
        <div 
          className="flex-1 overflow-y-auto p-8 space-y-8 neural-gradient scroll-smooth" 
          ref={scrollRef}
        >
          {messages.map((msg, i) => (
            <div key={i} className={cn(
              "flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500",
              msg.role === "user" ? "flex-row-reverse" : "flex-row"
            )}>
              {msg.role === "assistant" && (
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center shrink-0 shadow-lg border border-white/10 group">
                   <Zap className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                </div>
              )}
              <div className={cn(
                "max-w-[75%] p-5 rounded-3xl text-sm font-medium leading-relaxed shadow-xl transition-all hover:shadow-2xl",
                msg.role === "user" 
                  ? "bg-slate-900 text-white rounded-tr-none shadow-slate-200/50" 
                  : "bg-white text-slate-700 rounded-tl-none border border-slate-100 ring-1 ring-slate-100"
              )}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center shrink-0 animate-pulse">
                 <Zap className="w-4 h-4 text-indigo-400" />
              </div>
              <div className="bg-white p-5 rounded-3xl rounded-tl-none border border-slate-100 flex flex-col h-auto shadow-lg">
                <div className="flex items-center justify-center py-2">
                  <div className="animate-spin h-6 w-6 border-2 border-red-500 border-t-transparent rounded-full" />
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2 animate-pulse">Aura is thinking...</p>
              </div>
            </div>
          )}
        </div>

        {/* Suggested Actions */}
        {!isLoading && messages.length < 3 && (
           <div className="px-8 py-4 bg-white/50 border-t border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
              {[
                "Suggest channel pivot",
                "Analyze recent campaign ROI",
                "Generate viral hook for LinkedIn",
                "Audit market competitors"
              ].map(suggest => (
                <button 
                  key={suggest}
                  onClick={() => setInput(suggest)}
                  className="px-4 py-2 bg-white border border-slate-200 rounded-full text-[10px] font-bold text-slate-500 hover:border-indigo-400 hover:text-indigo-600 transition-all whitespace-nowrap shadow-sm"
                >
                  {suggest}
                </button>
              ))}
           </div>
        )}

        {/* Input Area */}
        <div className="p-8 bg-white border-t border-slate-100">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-indigo-500/0 rounded-2xl opacity-0 group-focus-within:opacity-100 transition duration-500" />
            <Input 
              placeholder="Inject query into neural network..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="h-16 border-slate-200 bg-slate-50 pl-6 pr-16 focus:bg-white focus:ring-0 transition-all rounded-2xl text-sm font-medium shadow-inner relative"
            />
            <Button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 bg-slate-900 text-white hover:bg-black rounded-xl transition-all shadow-xl active:scale-95"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </div>
          <div className="mt-4 flex items-center justify-between">
             <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Neural Link Synchronized</p>
             </div>
             <p className="text-[10px] text-slate-400 font-black tracking-widest uppercase">Node v7.4.2</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportChatWidget;
