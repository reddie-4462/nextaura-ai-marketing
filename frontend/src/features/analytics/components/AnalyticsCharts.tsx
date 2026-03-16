import { useState, useEffect } from "react";
import { analyticsService } from "@/services/api";
import { 
  BarChart3, 
  TrendingUp, 
  Sparkles, 
  Loader2, 
  Zap, 
  Users, 
  DollarSign,
  FileText,
  Target,
  Download,
  Activity
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart as RePieChart,
  Pie
} from "recharts";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/ui/MetricCard";
import { AnalyticsCard } from "@/components/ui/AnalyticsCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { useToast } from "@/hooks/use-toast";
import { StatBadge } from "@/components/ui/StatBadge";
import { cn } from "@/lib/utils";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";

const AnalyticsSkeleton = () => (
  <div className="space-y-10 animate-pulse">
    <div className="flex justify-between items-center">
      <div className="space-y-2">
        <LoadingSkeleton className="h-10 w-64 bg-slate-200" />
        <LoadingSkeleton className="h-4 w-96 bg-slate-100" />
      </div>
      <LoadingSkeleton className="h-11 w-40 bg-slate-200 rounded-lg" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} type="card" className="h-40" />)}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8">
        <LoadingSkeleton className="h-[450px] w-full rounded-2xl bg-slate-100" />
      </div>
      <div className="lg:col-span-4">
        <LoadingSkeleton className="h-[450px] w-full rounded-2xl bg-slate-100" />
      </div>
    </div>
  </div>
);

const AnalyticsCharts = () => {
    const [data, setData] = useState<any>(null);
    const [report, setReport] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isGeneratingReport, setIsGeneratingReport] = useState(false);
    const { toast } = useToast();

    useEffect(() => {
        const fetchStats = async () => {
            setIsLoading(true);
            try {
                const result = await analyticsService.getAnalytics();
                setData(result);
            } catch (error) {
                console.error("Failed to fetch analytics", error);
                toast({
                    title: "Sync Error",
                    description: "Failed to retrieve global telemetry data.",
                    variant: "destructive",
                });
            } finally {
                setIsLoading(false);
            }
        };
        fetchStats();
    }, []);

    const generateAIReport = async () => {
        setIsGeneratingReport(true);
        try {
            const result = await analyticsService.generateReport();
            setReport(result);
            toast({ title: "Intelligence Report Generated", description: "Aura has synthesized a deep-spectrum performance audit." });
        } catch (error) {
            toast({ title: "Generation Failed", description: "Could not generate AI report.", variant: "destructive" });
        } finally {
            setIsGeneratingReport(false);
        }
    };

    const SENTIMENT_COLORS = ['#10b981', '#f59e0b', '#ef4444'];

    if (isLoading) {
        return <AnalyticsSkeleton />;
    }

    return (
        <div className="max-w-7xl mx-auto animate-in fade-in duration-500 space-y-10">
            <PageHeader 
              title="Analytics Hub"
              description="Global performance telemetry and AI-driven resonance mapping."
              actions={
                <Button 
                    onClick={generateAIReport} 
                    disabled={isGeneratingReport} 
                    className="h-11 bg-slate-900 text-white hover:bg-black rounded-lg font-bold shadow-sm"
                >
                    {isGeneratingReport ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
                    {isGeneratingReport ? "Synthesizing..." : "Generate AI Audit"}
                </Button>
              }
            />

            {report && (
              <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-700 premium-card">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                  <FileText className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 mb-10 border-b border-white/10 pb-10">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                         <div className="px-2 py-1 rounded bg-indigo-500/20 border border-indigo-500/30 text-[10px] font-black text-indigo-400 uppercase tracking-widest">Neural Cluster Output</div>
                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <h3 className="text-3xl font-black tracking-tighter">Strategic Synthesis</h3>
                    </div>
                    <Button variant="ghost" className="h-12 px-6 border border-white/20 text-white hover:bg-white/10 gap-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95">
                       <Download className="w-4 h-4" /> Export Intelligence
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7 space-y-8">
                      <div className="bg-white/5 rounded-2xl p-8 border border-white/10 relative group hover:bg-white/10 transition-all duration-500">
                         <div className="absolute top-4 left-4">
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                         </div>
                         <p className="text-xl font-medium leading-relaxed text-slate-100 italic pl-8">
                           "{report.summary}"
                         </p>
                      </div>
                      <div className="mt-6 p-4 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
                         <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-2">Predicted Trend</p>
                         <p className="text-sm font-bold text-slate-200">{report.predicted_trend}</p>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-2">
                          <Activity className="w-3 h-3" /> Critical Insights
                        </h4>
                        <div className="grid grid-cols-1 gap-2">
                          {(report.key_insights || []).map((insight: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                               <div className="w-1 h-1 rounded-full bg-indigo-400" />
                               <span className="text-xs font-medium text-slate-300">{insight}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="lg:col-span-5">
                       <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                          <Target className="w-3 h-3" /> Tactical Directives
                       </h4>
                       <div className="grid grid-cols-1 gap-3">
                          {(report.optimization_tips || []).map((rec: string, i: number) => (
                            <div key={i} className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group">
                               <div className="w-6 h-6 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 text-[10px] font-black group-hover:scale-110 transition-transform">
                                  {i + 1}
                               </div>
                               <p className="text-xs font-bold text-slate-300 leading-normal pt-1">{rec}</p>
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard 
                    title="Engagement Rate" 
                    value={`${data?.metrics?.engagement_rate}%`} 
                    icon={TrendingUp} 
                    description="Interaction density score"
                    className="premium-card rounded-3xl p-8"
                />
                <MetricCard 
                    title="Neural Latency" 
                    value={`${data?.metrics?.ai_response_speed}s`} 
                    icon={Zap} 
                    description="Average AI reasoning cycle"
                    className="premium-card rounded-3xl p-8"
                />
                <MetricCard 
                    title="Interaction Rate" 
                    value={`${data?.metrics?.interaction_rate}%`} 
                    icon={Users} 
                    description="User engagement frequency"
                    className="premium-card rounded-3xl p-8"
                />
                <MetricCard 
                    title="System Pulse" 
                    value={`${(data?.metrics?.engagement_rate * 1.2).toFixed(1)}`} 
                    icon={Sparkles} 
                    description="Real-time operational health"
                    className="premium-card rounded-3xl p-8"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <AnalyticsCard
                    className="lg:col-span-8"
                    title="Resonance Over Time"
                    description="Performance clusters across global operational cycles."
                >
                    <div className="h-[350px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data?.charts?.engagement_line}>
                                <defs>
                                    <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 11 }} />
                                <Tooltip 
                                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                  itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                                />
                                <Area type="monotone" dataKey="engagement" stroke="#4f46e5" strokeWidth={3} fill="url(#colorEngage)" dot={{ fill: '#4f46e5', r: 4 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </AnalyticsCard>

                <AnalyticsCard
                    className="lg:col-span-4"
                    title="Sentiment Mix"
                    description="Emotional resonance distribution."
                >
                    <div className="h-[250px] w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <RePieChart>
                                <Pie
                                    data={data?.charts?.sentiment_pie}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {data?.charts?.sentiment_pie.map((entry: any, index: number) => (
                                        <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[index % SENTIMENT_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E2E8F0' }}
                                />
                            </RePieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-8 space-y-4">
                       {data?.charts?.sentiment_pie.map((item: any, index: number) => {
                         const total = data.charts.sentiment_pie.reduce((acc: number, curr: any) => acc + curr.value, 0);
                         const percentage = total > 0 ? ((item.value / total) * 100).toFixed(0) : 0;
                         const colors = ["bg-emerald-500", "bg-amber-500", "bg-rose-500"];
                         return (
                           <div key={item.name} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <div className={cn("w-2 h-2 rounded-full", colors[index % colors.length])} />
                                 <span className="text-xs font-semibold text-slate-500">{item.name}</span>
                              </div>
                              <span className="text-xs font-bold text-slate-900">{percentage}%</span>
                           </div>
                         );
                       })}
                    </div>
                </AnalyticsCard>
            </div>
        </div>
    );
};

export default AnalyticsCharts;
