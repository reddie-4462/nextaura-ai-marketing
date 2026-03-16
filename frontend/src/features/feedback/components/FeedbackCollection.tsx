import { useState, useEffect } from "react";
import { feedbackService } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Loader2, 
  Star, 
  TrendingUp, 
  ThumbsUp, 
  Meh, 
  ThumbsDown, 
  Plus, 
  MessageSquare, 
  Sparkles,
  PieChart,
  Filter,
  AlertCircle,
  Clock,
  CheckCircle2,
  ChevronDown,
  RefreshCcw,
  ArrowRight,
  Download
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatBadge } from "@/components/ui/StatBadge";
import { MetricCard } from "@/components/ui/MetricCard";
import { toast as hotToast } from "react-hot-toast";

const FeedbackCollection = () => {
  const [feedbacks, setFeedbacks] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [filters, setFilters] = useState({
    status: "",
    sentiment: "",
    urgency: ""
  });
  const [formData, setFormData] = useState({
    customer_name: "",
    content: "",
    rating: 5
  });
  const { toast } = useToast();

  useEffect(() => {
    fetchData();
  }, [filters]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const queryParams: any = {};
      if (filters.status) queryParams.status = filters.status;
      if (filters.sentiment) queryParams.sentiment = filters.sentiment;
      if (filters.urgency) queryParams.urgency = filters.urgency;

      const [listData, summaryData] = await Promise.all([
        feedbackService.getFeedback(queryParams),
        feedbackService.getSummary()
      ]);
      setFeedbacks(listData);
      setSummary(summaryData);
    } catch (error) {
      console.error("Failed to fetch feedback", error);
      toast({
        title: "Sync Interrupted",
        description: "Could not retrieve feedback resonance matrix.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.customer_name || !formData.content) {
      toast({ title: "Incomplete Sequence", description: "All fields must be populated.", variant: "destructive" });
      return;
    }
    setIsSubmitting(true);
    try {
      await feedbackService.submitFeedback(formData);
      hotToast.success("Feedback submitted successfully");
      toast({ title: "Feedback Captured", description: "Successfully indexed for sentiment analysis." });
      setFormData({ customer_name: "", content: "", rating: 5 });
      setShowAddForm(false);
      fetchData();
    } catch (error) {
      toast({ title: "Submission Failed", description: "Transmission failed. Please try again.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const SentimentIcon = ({ sentiment }: { sentiment: string }) => {
    switch (sentiment) {
      case "Positive": return <ThumbsUp className="w-4 h-4 text-emerald-500" />;
      case "Negative": return <ThumbsDown className="w-4 h-4 text-rose-500" />;
      default: return <Meh className="w-4 h-4 text-amber-500" />;
    }
  };

  const UrgencyBadge = ({ urgency }: { urgency: string }) => {
    const variants: any = { High: "error", Medium: "warning", Low: "success" };
    return <StatBadge label={`${urgency} Priority`} variant={variants[urgency] || "neutral"} />;
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const variants: any = { New: "neutral", "In Progress": "warning", Resolved: "success" };
    return <StatBadge label={status} variant={variants[status] || "neutral"} />;
  };

  const renderStars = (count: number) => {
    return (
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={cn(
              "w-3 h-3",
              i < count ? "fill-amber-400 text-amber-400" : "text-slate-200"
            )}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500 space-y-6">
      <PageHeader 
        title="Feedback Nexus"
        description="Monitor global sentiment and resolve friction points in real-time."
        actions={
          <div className="flex gap-2">
            <Button 
                variant="outline"
                onClick={() => fetchData()}
            >
                <RefreshCcw className={cn("w-4 h-4 mr-2", isLoading && "animate-spin")} />
                Sync
            </Button>
            <Button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="font-bold px-6"
            >
                <Plus className="w-4 h-4 mr-2" />
                Inject Signal
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
            title="Avg Rating" 
            value={summary?.average_rating || "0.0"} 
            icon={Star} 
            description="Across all sentiment vectors"
        />
        <MetricCard 
            title="Positive" 
            value={summary?.sentiment_distribution.Positive || 0} 
            icon={ThumbsUp} 
            description="Total constructive signals"
        />
        <MetricCard 
            title="High Friction" 
            value={summary?.urgent_count || 0} 
            icon={AlertCircle} 
            description="Critical priority segments"
        />
        <MetricCard 
            title="Total Packets" 
            value={summary?.total_feedback || 0} 
            icon={MessageSquare} 
            description="Indexed feedback items"
        />
      </div>

      <div className="space-y-6">
        {/* Filters Bar */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center justify-between">
          <div className="flex flex-wrap gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-9 px-4 border border-slate-100 font-bold text-xs">
                  <Filter className="w-3.5 h-3.5 mr-2 text-slate-400" />
                  Status: <span className="text-indigo-600 ml-1">{filters.status || "All"}</span>
                  <ChevronDown className="w-3.5 h-3.5 ml-2 text-slate-300" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => setFilters({...filters, status: ""})}>All Statuses</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilters({...filters, status: "New"})}>New</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilters({...filters, status: "In Progress"})}>In Progress</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilters({...filters, status: "Resolved"})}>Resolved</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-9 px-4 border border-slate-100 font-bold text-xs">
                  <Sparkles className="w-3.5 h-3.5 mr-2 text-slate-400" />
                  Sentiment: <span className="text-indigo-600 ml-1">{filters.sentiment || "All"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48">
                <DropdownMenuItem onClick={() => setFilters({...filters, sentiment: ""})}>All Sentiments</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilters({...filters, sentiment: "Positive"})}>Positive</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilters({...filters, sentiment: "Neutral"})}>Neutral</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilters({...filters, sentiment: "Negative"})}>Negative</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          {(filters.status || filters.sentiment || filters.urgency) && (
            <Button 
              variant="ghost" 
              size="sm"
              className="text-rose-500 font-bold text-xs hover:bg-rose-50"
              onClick={() => setFilters({status: "", sentiment: "", urgency: ""})}
            >
              Clear Filters
            </Button>
          )}
        </div>

        {showAddForm && (
          <div className="bg-white rounded-xl border border-indigo-200 shadow-xl p-8 max-w-2xl mx-auto animate-in zoom-in-95 duration-300">
            <h4 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-indigo-500" /> Manual Injection
            </h4>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Client Name</Label>
                  <Input 
                    placeholder="Enter name..."
                    value={formData.customer_name}
                    onChange={(e) => setFormData({...formData, customer_name: e.target.value})}
                    className="h-10 border-slate-200"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold">Resonance (Rating)</Label>
                  <div className="flex gap-1 h-10 items-center justify-around border border-slate-200 rounded-lg px-2 bg-slate-50">
                    {[1,2,3,4,5].map(num => (
                      <button 
                        key={num} 
                        onClick={() => setFormData({...formData, rating: num})}
                        className={cn(
                          "w-6 h-6 flex items-center justify-center rounded transition-colors",
                          formData.rating >= num ? "text-amber-400" : "text-slate-200"
                        )}
                      >
                        <Star className="w-4 h-4 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-semibold">Interaction Transcript</Label>
                <Textarea 
                  placeholder="Paste feedback here..."
                  value={formData.content}
                  onChange={(e) => setFormData({...formData, content: e.target.value})}
                  className="min-h-[120px] border-slate-200 resize-none font-medium"
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="ghost" onClick={() => setShowAddForm(false)}>Cancel</Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting}
                  className="bg-slate-900 text-white font-bold h-10 px-6 rounded-lg"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Authorize Signal"}
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {feedbacks.length > 0 ? feedbacks.map((f, i) => (
            <div key={i} className={cn(
              "bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:border-slate-300 transition-all group",
              f.urgency === "High" && "border-rose-100 bg-rose-50/10 shadow-rose-100/20"
            )}>
                <div className="p-6 flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-600 text-sm">
                        {f.customer_name[0]}
                      </div>
                      <div>
                        <h4 className="text-lg font-medium text-slate-900 group-hover:text-indigo-600 transition-colors">{f.customer_name}</h4>
                        {renderStars(f.rating)}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 pt-1">
                       <StatusBadge status={f.status} />
                       <UrgencyBadge urgency={f.urgency} />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                       <SentimentIcon sentiment={f.sentiment} />
                       <span className={cn(
                         "text-sm font-medium uppercase tracking-widest",
                         f.sentiment === "positive" ? "text-emerald-600" :
                         f.sentiment === "negative" ? "text-rose-600" :
                         "text-amber-600"
                       )}>
                         {f.sentiment} Vector
                       </span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium leading-relaxed bg-slate-50/50 p-4 rounded-xl border border-slate-100 italic">
                      "{f.feedback_text}"
                    </p>
                  </div>

                  <div className="p-4 bg-slate-900 rounded-xl text-white group-hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-widest">Aura Summary</p>
                    </div>
                    <p className="text-sm text-gray-400 font-medium leading-relaxed italic">
                      {f.ai_summary}
                    </p>
                  </div>
                </div>
              
              <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-between items-center group-hover:bg-slate-100/50 transition-colors">
                 <div className="flex items-center gap-2 text-slate-400">
                   <Clock className="w-3.5 h-3.5 text-slate-300" />
                   <span className="text-[10px] font-bold uppercase tracking-widest">
                     Inbound: {new Date(f.created_at).toLocaleDateString()}
                   </span>
                 </div>
                 <Button variant="ghost" size="sm" className="h-8 text-indigo-600 font-bold text-xs gap-1.5 hover:bg-white border border-transparent hover:border-slate-200">
                   Resolve <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                 </Button>
              </div>
            </div>
          )) : (
            <div className="col-span-full h-80 flex flex-col items-center justify-center text-center p-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <MessageSquare className="w-10 h-10 text-slate-200 mb-4" />
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">Signal Void</h3>
              <p className="text-xs text-slate-400 max-w-[280px]">No transmissions detected. Realign filters or inject a manual signal.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackCollection;
