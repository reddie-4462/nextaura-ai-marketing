import { useState } from "react";
import { campaignService } from "@/services/api";
import { 
  Sparkles, 
  Loader2, 
  Target, 
  Megaphone, 
  Calendar, 
  DollarSign, 
  Rocket,
  CheckCircle2,
  ChevronRight,
  Copy,
  Check,
  ArrowLeft,
  Layout,
  MessageSquare
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatBadge } from "@/components/ui/StatBadge";

const CampaignWizard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    business_type: "",
    product_description: "",
    target_audience: "",
    budget: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleNext = () => {
    if (step === 1 && (!formData.business_type || !formData.product_description)) {
      toast({ title: "Validation Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    if (step === 2 && (!formData.target_audience || !formData.budget)) {
      toast({ title: "Validation Error", description: "Please fill in all fields.", variant: "destructive" });
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const generatePlan = async () => {
    setIsLoading(true);
    try {
      const data = await campaignService.generateCampaign(formData);
      setPlan(data);
      setStep(4);
      toast({ title: "Campaign Engineered", description: "AI has successfully synthesized your campaign architecture." });
    } catch (error) {
      toast({ title: "Synthesis Failed", description: "Could not generate campaign intelligence.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({ title: "Copied", description: "Plan copied to clipboard." });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title="Campaign Architect"
        description="Synthesize high-fidelity marketing architectures powered by LLaMA 3."
        actions={
          step > 1 && step < 4 && (
            <Button variant="ghost" onClick={handleBack} className="text-slate-500 font-semibold">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back
            </Button>
          )
        }
      />

      {isLoading ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
          <div className="flex items-center justify-center py-6">
            <div className="animate-spin h-6 w-6 border-2 border-red-500 border-t-transparent rounded-full" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mt-6">Architecting Strategy</h3>
          <p className="text-slate-500 mt-2 max-w-sm mx-auto">LLaMA 3 is synthesizing high-fidelity marketing architectures for your brand.</p>
        </div>
      ) : step < 4 && (
        <div className="flex items-center gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto neural-gradient">
          {[
            { id: 1, label: "Core Directives", icon: Layout },
            { id: 2, label: "Target Parameters", icon: Target },
            { id: 3, label: "Final Calibration", icon: Sparkles },
          ].map((s) => (
            <div 
              key={s.id} 
              className={cn(
                "flex items-center gap-3 px-6 py-3 rounded-xl transition-all shrink-0",
                step === s.id ? "bg-slate-900 text-white shadow-xl" : "text-slate-400"
              )}
            >
              <s.icon className={cn("w-4 h-4", step === s.id ? "text-indigo-400" : "text-slate-300")} />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">{s.label}</span>
              {step > s.id && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {step === 1 && (
          <div className="p-8 space-y-8 animate-in slide-in-from-right-4 duration-300">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-700">Business Sector</Label>
                <Input 
                  placeholder="e.g. Fintech SaaS for startups"
                  value={formData.business_type}
                  onChange={(e) => setFormData({...formData, business_type: e.target.value})}
                  className="h-12 border-slate-200 focus:bg-white"
                />
                <p className="text-xs text-slate-400">Specify the primary industry cluster for optimization.</p>
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-700">Product/Asset Description</Label>
                <Textarea 
                  placeholder="Describe your core value proposition..."
                  value={formData.product_description}
                  onChange={(e) => setFormData({...formData, product_description: e.target.value})}
                  className="min-h-[150px] border-slate-200 resize-none"
                />
              </div>
              <Button onClick={handleNext} className="w-full h-12 bg-slate-900 text-white hover:bg-black rounded-lg font-bold">
                Continue Synthesis <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 space-y-8 animate-in slide-in-from-right-4 duration-300">
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-700">Target Persona</Label>
                <Input 
                  placeholder="e.g. CTOs at Series A startups in NYC"
                  value={formData.target_audience}
                  onChange={(e) => setFormData({...formData, target_audience: e.target.value})}
                  className="h-12 border-slate-200"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-slate-700">Capital Allocation (USD)</Label>
                <Input 
                  placeholder="e.g. $10,000"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="h-12 border-slate-200"
                />
              </div>
              <Button onClick={handleNext} className="w-full h-12 bg-slate-900 text-white hover:bg-black rounded-lg font-bold">
                Final Review <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="p-10 space-y-10 animate-in slide-in-from-right-4 duration-500">
            <div className="p-8 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sector</span>
                <span className="text-sm font-bold text-slate-900">{formData.business_type}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Persona</span>
                <span className="text-sm font-bold text-slate-900">{formData.target_audience}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Budget</span>
                <span className="text-sm font-bold text-slate-900">{formData.budget}</span>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <Button onClick={generatePlan} disabled={isLoading} className="w-full h-16 bg-slate-900 hover:bg-black text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-[0.98]">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin mr-3" /> : <Sparkles className="w-5 h-5 mr-3 text-indigo-400" />}
                {isLoading ? "Synthesizing Neural Lattice..." : "Initialize Neural Synthesis"}
              </Button>
              <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest bg-slate-100/50 py-2 rounded-lg">Neural processor standing by for allocation.</p>
            </div>
          </div>
        )}

        {step === 4 && plan && (
          <div className="p-8 space-y-10 animate-in zoom-in-95 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-100">
              <div className="space-y-1">
                <StatBadge label="Synthesis Complete" variant="success" className="mb-2" />
                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{plan.headline}</h3>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => copyToClipboard(JSON.stringify(plan))} className="border-slate-200 h-10 px-4 rounded-lg">
                  {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                  Export Plan
                </Button>
                <Button size="sm" onClick={() => setStep(1)} className="bg-slate-900 text-white h-10 px-4 rounded-lg">
                   New Blueprint
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <Target className="w-4 h-4 text-indigo-500" /> Campaign Idea
                  </h4>
                  <p className="text-slate-700 font-medium leading-relaxed">{plan.campaign_idea}</p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <Rocket className="w-4 h-4 text-emerald-500" /> Marketing Strategy
                  </h4>
                  <p className="text-slate-700 font-medium leading-relaxed">{plan.marketing_strategy}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                  <h4 className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <MessageSquare className="w-4 h-4 text-amber-500" /> Social Captions
                  </h4>
                  <ul className="space-y-3">
                    {plan.social_media_captions.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <Megaphone className="w-4 h-4 text-indigo-500" /> Promotion Plan
                  </h4>
                  <p className="text-slate-700 font-medium leading-relaxed">{plan.promotion_plan}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignWizard;
