import { useState } from "react";
import { contentService } from "@/services/api";
import { 
  Sparkles, 
  Loader2, 
  Instagram, 
  Facebook, 
  Linkedin, 
  Twitter,
  Copy,
  Check,
  RefreshCcw,
  Layout,
  Send,
  Hash,
  MessageCircle,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatBadge } from "@/components/ui/StatBadge";
import { toast as hotToast } from "react-hot-toast";

const ContentGeneratorPanel = () => {
  const [formData, setFormData] = useState({
    business_name: "",
    product_description: "",
    promotion_goal: "",
    platform: "Instagram",
    tone: "professional"
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!formData.business_name || !formData.product_description || !formData.promotion_goal) {
      toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    hotToast.loading("Generating content...");
    try {
      const data = await contentService.generateContent(formData);
      setResult(data);
      hotToast.dismiss();
      hotToast.success("Content generated successfully!");
      toast({ title: "Content Synthesized", description: "AI has generated your marketing assets." });
    } catch (error) {
      hotToast.dismiss();
      hotToast.error("Failed to generate content");
      toast({ title: "Generation Failed", description: "Could not generate content.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
    toast({ title: "Copied", description: "Copied to clipboard." });
  };

  const platformIcons: any = {
    Instagram: <Instagram className="w-5 h-5" />,
    Facebook: <Facebook className="w-5 h-5" />,
    LinkedIn: <Linkedin className="w-5 h-5" />,
    Twitter: <Twitter className="w-5 h-5" />
  };

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title="Content Studio"
        description="Transform product directives into platform-optimized social assets."
        actions={
          <div className="flex items-center gap-2">
            <StatBadge label="LLaMA 3 Engaged" variant="neutral" />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Creative Brief Matrix */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 space-y-6 premium-card relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
               <Layout className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="p-3 bg-slate-900 rounded-xl shadow-lg">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-slate-900 uppercase tracking-widest">Creative Brief</h3>
                <p className="text-sm text-gray-600 font-bold uppercase tracking-tight">AI Asset Orchestration</p>
              </div>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Brand Identity</Label>
                <Input 
                  placeholder="Brand name..."
                  value={formData.business_name}
                  onChange={(e) => setFormData({...formData, business_name: e.target.value})}
                  className="h-12 border-slate-200 bg-slate-50 rounded-xl focus:bg-white transition-all font-bold text-sm"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Asset Parameters</Label>
                <Textarea 
                  placeholder="Primary product details..."
                  value={formData.product_description}
                  onChange={(e) => setFormData({...formData, product_description: e.target.value})}
                  className="min-h-[100px] border-slate-200 bg-slate-50 rounded-xl focus:bg-white transition-all font-medium text-sm resize-none p-4"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Objective Vector</Label>
                <Textarea 
                  placeholder="Primary conversion goal..."
                  value={formData.promotion_goal}
                  onChange={(e) => setFormData({...formData, promotion_goal: e.target.value})}
                  className="min-h-[100px] border-slate-200 bg-slate-50 rounded-xl focus:bg-white transition-all font-medium text-sm resize-none p-4"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Node</Label>
                  <Select value={formData.platform} onValueChange={(v) => setFormData({...formData, platform: v})}>
                    <SelectTrigger className="h-12 rounded-xl border-slate-200 bg-slate-50 text-xs font-black uppercase tracking-widest">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="Facebook">Facebook</SelectItem>
                      <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                      <SelectItem value="Twitter">X / Twitter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Resonance</Label>
                  <Select value={formData.tone} onValueChange={(v) => setFormData({...formData, tone: v})}>
                    <SelectTrigger className="h-12 rounded-xl border-slate-200 bg-slate-50 text-xs font-black uppercase tracking-widest">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="bold">Disruptive</SelectItem>
                      <SelectItem value="luxury">Premium</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={handleGenerate} 
                disabled={isLoading} 
                className="w-full h-12 font-bold uppercase tracking-widest active:scale-[0.98]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" /> 
                    Initializing Synthesis
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" /> 
                    Synthesize Campaign
                  </>
                )}
              </Button>
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden group">
             <div className="absolute bottom-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-1000">
                <Zap className="w-24 h-24" />
             </div>
             <div className="flex items-center gap-3 mb-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Model Status</p>
             </div>
             <p className="text-xs font-bold leading-relaxed text-slate-300">Neural Lattice v4.0 is operating at peak efficiency. Synthesis latency: <span className="text-white">Optimized</span>.</p>
          </div>
        </div>

        {/* Results Area */}
        <div className="lg:col-span-8">
          {isLoading ? (
            <div className="h-full min-h-[500px] bg-white border border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center">
              <div className="flex items-center justify-center py-6">
                <div className="animate-spin h-6 w-6 border-2 border-red-500 border-t-transparent rounded-full" />
              </div>
              <p className="text-sm font-medium text-slate-500 mt-4 animate-pulse">Aura is synthesizing your creative payload...</p>
            </div>
          ) : !result ? (
            <div className="h-full min-h-[500px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-12 text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-6 group-hover:scale-105 transition-transform">
                <Sparkles className="w-8 h-8 text-slate-200" />
              </div>
              <h3 className="text-lg font-semibold text-slate-400 mb-2">Awaiting Directives</h3>
              <p className="text-sm text-slate-400 max-w-[280px]">Fill out the creative brief to initialize content synthesis.</p>
            </div>
          ) : (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Primary Content Card */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-900 rounded-lg text-white">
                      {platformIcons[formData.platform]}
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-slate-900">{formData.platform} Payload</h4>
                      <p className="text-sm text-gray-600 font-bold uppercase tracking-widest">{formData.tone} Resonance</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => copyToClipboard(result.ad_copy, 'ad_copy')} className="h-9 w-9 p-0">
                    {copiedField === 'ad_copy' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                  </Button>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-600 leading-relaxed italic border-l-4 border-slate-100 pl-6">
                    {result.ad_copy}
                  </p>
                </div>
              </div>

              {/* Social Fragments */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                  <h4 className="flex items-center gap-2 text-sm font-medium text-gray-600 uppercase tracking-widest mb-4">
                    <MessageCircle className="w-3 h-3" /> Social Captions
                  </h4>
                  <div className="space-y-3">
                    {result.social_media_captions.map((cap: string, i: number) => (
                      <div 
                        key={i} 
                        className="p-3 bg-slate-50 rounded-lg border border-slate-100 group cursor-pointer hover:bg-white hover:border-slate-300 transition-all flex items-start justify-between"
                        onClick={() => copyToClipboard(cap, `cap-${i}`)}
                      >
                        <p className="text-xs font-medium text-slate-600 italic">"{cap}"</p>
                        {copiedField === `cap-${i}` ? <Check className="w-3 h-3 text-emerald-500 mt-1" /> : <Copy className="w-3 h-3 text-slate-300 opacity-0 group-hover:opacity-100 mt-1" />}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
                    <h4 className="flex items-center gap-2 text-sm font-medium text-gray-600 uppercase tracking-widest mb-4">
                      <Hash className="w-3 h-3" /> Optimized Tags
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.hashtags.map((tag: string, i: number) => (
                        <button 
                          key={i} 
                          onClick={() => copyToClipboard(tag, `tag-${i}`)}
                          className="px-3 py-1 bg-slate-50 rounded-full text-[10px] font-bold text-slate-600 border border-slate-100 hover:border-slate-300 transition-all"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-xl p-6 text-white shadow-lg overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                       <Send className="w-16 h-16" />
                    </div>
                    <div className="relative z-10">
                      <h4 className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-2">Ready to Deploy?</h4>
                      <p className="text-sm text-gray-600 mb-4">Finalize and schedule this asset cluster immediately.</p>
                      <div className="flex gap-2">
                        <Button className="flex-1 h-9 bg-white text-slate-900 hover:bg-slate-200 text-xs font-bold rounded-lg py-0">
                           Schedule
                        </Button>
                        <Button variant="ghost" onClick={handleGenerate} className="flex-1 h-9 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold rounded-lg py-0">
                           Regenerate
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentGeneratorPanel;
