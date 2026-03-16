import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardLayout from "@/layouts/DashboardLayout";
import { 
  TrendingUp, 
  Users, 
  MousePointer2, 
  Eye, 
  Plus, 
  ShieldCheck,
  Zap,
  Activity,
  ArrowRight,
  Sparkles,
  BarChart3,
  Search,
  MessageSquare,
  Loader2,
  Layout,
  Star,
  ThumbsUp,
  Image as ImageIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { cn } from "@/lib/utils";
import { analyticsService } from "@/services/api";

// Reusable UI components
import { MetricCard } from "@/components/ui/MetricCard";
import { AnalyticsCard } from "@/components/ui/AnalyticsCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { StatBadge } from "@/components/ui/StatBadge";

// Feature Imports
import CampaignWizard from "@/features/campaigns/components/CampaignWizard";
import CampaignDashboard from "@/features/campaigns/components/CampaignDashboard";
import ContentGeneratorPanel from "@/features/content-gen/components/ContentGeneratorPanel";
import PosterGenerator from "@/features/content-gen/components/PosterGenerator";
import CompetitorInsightCard from "@/features/competitors/components/CompetitorInsightCard";
import SupportChatWidget from "@/features/support/components/SupportChatWidget";
import AnalyticsCharts from "@/features/analytics/components/AnalyticsCharts";
import FeedbackCollection from "@/features/feedback/components/FeedbackCollection";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

const HomeSkeleton = () => (
  <div className="space-y-6 animate-pulse">
    <div className="flex justify-between items-center py-10">
      <div className="space-y-2">
        <LoadingSkeleton className="h-10 w-64 bg-slate-200" />
        <LoadingSkeleton className="h-4 w-96 bg-slate-100" />
      </div>
      <div className="flex gap-3">
        <LoadingSkeleton className="h-10 w-24 bg-slate-100 rounded-xl" />
        <LoadingSkeleton className="h-10 w-32 bg-slate-200 rounded-xl" />
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {[1, 2, 3, 4].map(i => <LoadingSkeleton key={i} type="card" className="h-32" />)}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8">
        <LoadingSkeleton className="h-[450px] w-full rounded-2xl bg-slate-100" />
      </div>
      <div className="lg:col-span-4">
        <LoadingSkeleton className="h-[450px] w-full rounded-2xl bg-slate-100" />
      </div>
    </div>
  </div>
);

const HomeView = ({ stats, navigate }: { stats: any, navigate: any }) => {
  if (!stats) return <HomeSkeleton />;

  const totalReach = stats.charts.engagement_line.reduce((acc: number, curr: any) => acc + curr.reach, 0);

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Neural Command Center"
        description="Monitor your autonomous AI swarm and multi-vector campaign resonance."
        actions={
          <div className="flex items-center gap-3">
            <Button variant="outline" className="hidden sm:flex font-bold text-xs uppercase tracking-widest">
               Pulse Report
            </Button>
            <Button className="font-bold text-xs uppercase tracking-widest" onClick={() => navigate("/campaigns")}>
               <Plus className="w-4 h-4 mr-2" /> New Strategy
            </Button>
          </div>
        }
      />

      <SectionContainer>
        <MetricCard 
          title="Active Campaigns" 
          value={stats.metrics.active_campaigns} 
          icon={Zap} 
          iconColor="indigo"
          trend="up"
          trendValue="+12%"
          description="Running AI optimization agents"
        />
        <MetricCard 
          title="Average Rating" 
          value={stats.metrics.average_rating} 
          icon={Star} 
          iconColor="amber"
          trend="up"
          trendValue="4.8/5"
          description="Customer sentiment resonance"
        />
        <MetricCard 
          title="Queries Today" 
          value={stats.metrics.queries_today} 
          icon={MessageSquare} 
          iconColor="blue"
          trend="up"
          trendValue="+24%"
          description="AI-handled customer inquiries"
        />
        <MetricCard 
          title="Total Feedback" 
          value={stats.metrics.feedback_count} 
          icon={ThumbsUp} 
          iconColor="emerald"
          trend="up"
          trendValue="+15%"
          description="Indexed feedback items"
        />
      </SectionContainer>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AnalyticsCard
          className="lg:col-span-8"
          title="Reach Dynamics"
          description="Daily impression fluctuations across all synthesized sectors."
        >
          <div className="h-[350px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.charts.engagement_line}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#FFFFFF', 
                    borderRadius: '12px', 
                    border: '1px solid #E2E8F0', 
                    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' 
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="reach" 
                  stroke="#0F172A" 
                  strokeWidth={3}
                  fill="#F8FAFC"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AnalyticsCard>

        <AnalyticsCard
          className="lg:col-span-4"
          title="Channel Breakdown"
          description="Harmonic distribution of reach."
        >
          <div className="h-[250px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.charts.content_performance_bar} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }}
                  width={70}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="value" fill="#0F172A" radius={[0, 4, 4, 0]} barSize={12} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="pt-6 border-t border-slate-100">
             <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                <div>
                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Calculated Velocity</p>
                   <p className="text-xl font-bold text-slate-900">{stats.metrics.engagement_rate}%</p>
                </div>
                <Zap className="w-5 h-5 text-indigo-400" />
             </div>
          </div>
        </AnalyticsCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Agent Hub */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-xl transition-all duration-500">
          <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Agent Swarm</h3>
            <StatBadge label="Live" variant="success" />
          </div>
          <div className="flex-1 divide-y divide-slate-100">
            {[
              { name: "Aura Planning", icon: Zap, status: stats.metrics.campaigns_count > 0 ? "Operational" : "Idle", color: "text-amber-500" },
              { name: "Market Scout", icon: Search, status: stats.metrics.feedback_count > 0 ? "Scouting" : "Standby", color: "text-indigo-500" },
              { name: "Content Synth", icon: Sparkles, status: stats.metrics.campaigns_count > 0 ? "Live" : "Idle", color: "text-slate-900" },
              { name: "Response Node", icon: MessageSquare, status: stats.metrics.messages_count > 0 ? "Active" : "Idle", color: "text-emerald-500" },
            ].map((agent, i) => (
              <div key={i} className="p-5 flex items-center justify-between hover:bg-slate-50/80 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn("p-2 rounded-lg bg-white border border-slate-100 shadow-sm transition-transform group-hover:scale-110 duration-300", agent.color)}>
                    <agent.icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{agent.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{agent.status}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                   {[1,2,3].map(dot => (
                     <div key={dot} className={cn("w-1 h-1 rounded-full", agent.status !== "Idle" ? "bg-indigo-400 animate-pulse" : "bg-slate-200")} style={{ animationDelay: `${dot * 200}ms` }} />
                   ))}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 bg-slate-50 border-t border-slate-100">
             <Button variant="ghost" className="w-full h-10 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-all">
               Initialize Custom Agent
             </Button>
          </div>
        </div>

        {/* Intelligence Feed */}
        <div className="bg-slate-950 text-white rounded-2xl shadow-2xl p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
             <Zap className="w-32 h-32" />
          </div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Aura Priority Alert</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight">System Performance Optimal</h3>
            <p className="text-slate-400 text-sm mb-10 leading-relaxed font-medium">Neural scans identified <span className="text-white font-bold underline decoration-indigo-500 decoration-2 underline-offset-4">stable resonance</span> across all active platform nodes. No anomalous friction detected.</p>
            
            <div className="mt-auto space-y-3">
              {[
                { label: "View Analytics Audit", icon: ArrowRight, path: "/analytics" },
                { label: "Analyze Competitor Gap", icon: Search, path: "/competitors" },
              ].map((action) => (
                <button 
                  key={action.label} 
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group/item overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/0 via-indigo-500/5 to-indigo-500/0 -translate-x-full group-hover/item:translate-x-full transition-transform duration-1000" />
                  <span className="text-xs font-bold text-slate-300 group-hover/item:text-white relative z-10">{action.label}</span>
                  <action.icon className="w-4 h-4 text-slate-500 group-hover/item:text-white transition-transform group-hover/item:translate-x-1 relative z-10" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Access Matrix */}
        <div className="space-y-6">
          <div className="premium-card p-6 space-y-6 bg-white/50 backdrop-blur-sm">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Command Matrix</h3>
            <div className="grid grid-cols-2 gap-4">
               {[
                 { label: "Market Intel", icon: Search, path: "/competitors", color: "text-indigo-600" },
                 { label: "Synth Studio", icon: Sparkles, path: "/content", color: "text-amber-500" },
                 { label: "Poster Architect", icon: ImageIcon, path: "/poster", color: "text-rose-500" },
                 { label: "Neural Chat", icon: MessageSquare, path: "/support", color: "text-emerald-500" },
                 { label: "Deep Audit", icon: BarChart3, path: "/analytics", color: "text-slate-900" },
               ].map((tool) => (
                 <button 
                   key={tool.label}
                   onClick={() => navigate(tool.path)}
                   className="p-4 bg-white rounded-2xl border border-slate-100 hover:border-slate-300 hover:shadow-xl hover:-translate-y-1 transition-all text-center space-y-3 group"
                 >
                    <div className={cn("p-2 rounded-xl bg-slate-50 w-fit mx-auto transition-colors group-hover:bg-white", tool.color)}>
                      <tool.icon className="w-5 h-5" />
                    </div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-tight group-hover:text-slate-900">{tool.label}</p>
                 </button>
               ))}
            </div>
          </div>

          <div className="p-6 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-200 relative overflow-hidden group cursor-pointer active:scale-95 transition-all">
             <div className="absolute top-0 right-0 p-4 opacity-20">
                <Zap className="w-16 h-16 text-white" />
             </div>
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                   <ShieldCheck className="w-4 h-4 text-white" />
                   <p className="text-xs font-black text-white/90 uppercase tracking-widest">System Integrity</p>
                </div>
                <p className="text-sm font-bold text-white mb-1">Swarm Optimization Active</p>
                <p className="text-[11px] text-white/70 leading-relaxed font-medium">Neural lattice is operating at peak efficiency. No action required.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const data = await analyticsService.getAnalytics();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
        toast({
          title: "Telemetry Sync Failed",
          description: "Could not establish a connection with the neural backend.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, [location.pathname]);

  const [activeCampaignTab, setActiveCampaignTab] = useState("manage");

  const renderContent = () => {
    switch (location.pathname) {
      case "/campaigns":
        return (
          <Tabs defaultValue="manage" onValueChange={setActiveCampaignTab} className="space-y-8">
            <div className="flex justify-center">
              <TabsList className="bg-slate-100 p-1 rounded-2xl h-14 border border-slate-200 shadow-sm">
                <TabsTrigger value="manage" className="rounded-xl px-8 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all gap-2">
                  <Layout className="w-3.5 h-3.5" /> Manage Swarm
                </TabsTrigger>
                <TabsTrigger value="create" className="rounded-xl px-8 font-black text-[10px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Neural Architect
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="manage" className="mt-0">
              <CampaignDashboard key={activeCampaignTab} />
            </TabsContent>
            <TabsContent value="create" className="mt-0">
              <CampaignWizard />
            </TabsContent>
          </Tabs>
        );
      case "/content":
        return <ContentGeneratorPanel />;
      case "/poster":
        return <PosterGenerator />;
      case "/competitors":
        return <CompetitorInsightCard />;
      case "/support":
        return <SupportChatWidget />;
      case "/analytics":
        return <AnalyticsCharts />;
      case "/feedback":
        return <FeedbackCollection />;
      case "/dashboard":
      default:
        return <HomeView stats={stats} navigate={navigate} />;
    }
  };

  return (
    <DashboardLayout>
      {renderContent()}
    </DashboardLayout>
  );
};

export default Dashboard;
