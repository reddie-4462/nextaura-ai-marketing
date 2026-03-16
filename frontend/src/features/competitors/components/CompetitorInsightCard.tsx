import { useState } from "react";
import { competitorService } from "@/services/api";
import { 
  Target, 
  Search, 
  Zap, 
  Loader2, 
  ShieldAlert, 
  TrendingUp, 
  ArrowRight, 
  BarChart3, 
  RefreshCcw, 
  Lightbulb, 
  Sparkles,
  Trophy,
  Activity,
  ChevronRight,
  Trash2, 
  User,
  MoreVertical,
  Minus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatBadge } from "@/components/ui/StatBadge";
import { toast as hotToast } from "react-hot-toast";

const CompetitorInsightCard = () => {
  const [formData, setFormData] = useState({
    competitor_name: "",
    website: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleAnalyze = async () => {
    if (!formData.competitor_name || !formData.website) {
      toast({ title: "Incomplete Parameters", description: "Scanning requires both company name and website.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const data = await competitorService.analyzeCompetitor(formData);
      setResult(data);
      hotToast.success("Competitor analysis completed");
      toast({ title: "Intelligence Gathered", description: `Deep scan of ${formData.competitor_name} is finalized.` });
    } catch (error) {
      toast({ title: "Scan Failed", description: "Could not retrieve competitor data.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title="Market Intel"
        description="Deep-spectrum scouting and competitive benchmarking powered by LLaMA 3."
        actions={
          <div className="flex items-center gap-2">
            <StatBadge label="Real-time Scanning" variant="success" />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Scanner Matrix */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 space-y-6 premium-card overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
               <Target className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="p-3 bg-slate-900 rounded-xl shadow-lg">
                <Search className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-slate-900 uppercase tracking-widest">Entity Scanner</h3>
                <p className="text-sm text-gray-600 font-bold uppercase tracking-tight">Multi-Vector Analysis</p>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Target Signature</Label>
                <Input 
                  placeholder="Company name..."
                  value={formData.competitor_name}
                  onChange={(e) => setFormData({...formData, competitor_name: e.target.value})}
                  className="h-12 border-slate-200 bg-slate-50 rounded-xl focus:bg-white transition-all font-bold text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Digital Vector (Website)</Label>
                <Input 
                  placeholder="https://competitor.com"
                  value={formData.website}
                  onChange={(e) => setFormData({...formData, website: e.target.value})}
                  className="h-12 border-slate-200 bg-slate-50 rounded-xl focus:bg-white transition-all font-bold text-sm"
                />
              </div>

              <Button 
                onClick={handleAnalyze} 
                disabled={isLoading}
                className="w-full h-14 bg-slate-900 hover:bg-black text-white rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 group"
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <Zap className="w-5 h-5 mr-3 text-indigo-400 group-hover:animate-pulse" />}
                {isLoading ? "Synthesizing..." : "Initialize Neural Scan"}
              </Button>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
               <ShieldAlert className="w-16 h-16" />
            </div>
            <div className="relative z-10">
              <h4 className="text-sm font-medium text-indigo-400 uppercase tracking-widest mb-2">Operational Protocol</h4>
              <p className="text-sm text-gray-400">Analysis uses high-frequency vector matching across live market indices.</p>
            </div>
          </div>
        </div>

        {/* Intelligence Matrix */}
        <div className="lg:col-span-8">
          {isLoading ? (
            <div className="h-full min-h-[500px] bg-white border border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center">
              <div className="flex items-center justify-center py-6">
                <div className="animate-spin h-6 w-6 border-2 border-red-500 border-t-transparent rounded-full" />
              </div>
              <p className="text-sm font-medium text-slate-500 mt-4 animate-pulse">Gathering deep-spectrum market intelligence...</p>
            </div>
          ) : !result ? (
            <div className="h-full min-h-[500px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-12 text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-6 group-hover:rotate-12 transition-transform">
                <Target className="w-8 h-8 text-slate-200" />
              </div>
              <h3 className="text-lg font-semibold text-slate-400 mb-2">Intelligence Standby</h3>
              <p className="text-sm text-slate-400 max-w-[280px]">Identify a competitor signature to generate tactical battle cards.</p>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Summary Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 rounded-lg">
                      <TrendingUp className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{formData.competitor_name}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{formData.industry} Strategy</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={handleAnalyze} className="h-9 gap-2 px-3 border border-slate-200 rounded-lg">
                    <RefreshCcw className={cn("w-3.5 h-3.5", isLoading && "animate-spin")} />
                    <span className="text-xs font-bold">Refresh</span>
                  </Button>
                </div>
                <div className="p-6">
                   <p className="text-sm text-gray-600 leading-relaxed italic border-l-4 border-rose-100 pl-6">
                      {result.marketing_strategy}
                   </p>
                </div>
              </div>

              {/* Tactical Grids */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                  <h4 className="flex items-center gap-2 text-sm font-medium text-gray-600 uppercase tracking-widest mb-4">
                    <Activity className="w-3 h-3 text-rose-500" /> Pricing Trends
                  </h4>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">{result.pricing_trends}</p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                  <h4 className="flex items-center gap-2 text-sm font-medium text-gray-600 uppercase tracking-widest mb-4">
                    <Trophy className="w-3 h-3 text-amber-500" /> Current Offers
                  </h4>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">{result.offers}</p>
                </div>
              </div>

              {/* Strategic Insights */}
              <div className="bg-slate-900 rounded-xl p-6 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5">
                   <Lightbulb className="w-24 h-24" />
                </div>
                <div className="relative z-10">
                   <h4 className="flex items-center gap-2 text-sm font-medium text-indigo-400 uppercase tracking-widest mb-4">
                    <Sparkles className="w-3 h-3" /> Review Sentiment
                  </h4>
                  <p className="text-sm text-slate-300 font-medium leading-relaxed">{result.review_sentiment}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompetitorInsightCard;
