import { useState, useEffect } from "react";
import { contentService } from "@/services/api";
import { 
  Image as ImageIcon, 
  Loader2, 
  Download, 
  Plus, 
  Sparkles,
  Zap,
  Send,
  Phone,
  Mail,
  Building2,
  Package,
  History,
  ExternalLink,
  Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatBadge } from "@/components/ui/StatBadge";
import { toast as hotToast } from "react-hot-toast";

import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

const PosterGenerator = () => {
  const [formData, setFormData] = useState({
    company_name: "",
    product_name: "",
    offer_details: "",
    contact_number: "",
    email: "",
    poster_color: "Red",
    poster_style: "Modern",
    theme: "modern"
  });
  const [customColor, setCustomColor] = useState("#ef4444");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await contentService.getPosterHistory();
      setHistory(data);
    } catch (error) {
      console.error("Failed to fetch poster history", error);
    }
  };

  const handleGenerate = async () => {
    if (!formData.company_name || !formData.product_name || !formData.offer_details || !formData.contact_number || !formData.email) {
      toast({ title: "Validation Error", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    hotToast.loading("Generating poster...");
    try {
      const payload = {
        ...formData,
        poster_color: formData.poster_color === "Custom" ? customColor : formData.poster_color
      };
      const data = await contentService.generatePoster(payload);
      setResult(data);
      fetchHistory();
      hotToast.dismiss();
      hotToast.success("Poster generated successfully!");
      toast({ title: "Poster Ready", description: "Your AI marketing poster has been rendered." });
    } catch (error) {
      hotToast.dismiss();
      hotToast.error("Failed to generate poster");
      toast({ title: "Generation Failed", description: "Could not generate poster image.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const downloadPoster = () => {
    if (!result) return;
    const link = document.createElement("a");
    link.href = `http://localhost:8000${result.image_url}`;
    link.download = `poster_${result.company_name.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    hotToast.success("Poster downloaded");
  };

  const handleDelete = async (e: React.MouseEvent, posterId: string) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this poster?")) return;

    try {
      await contentService.deletePoster(posterId);
      hotToast.success("Poster deleted");
      if (result && result.poster_id === posterId) {
        setResult(null);
      }
      fetchHistory();
    } catch (error) {
      console.error("Failed to delete poster", error);
      hotToast.error("Failed to delete poster");
    }
  };

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <PageHeader 
        title="Poster Architect"
        description="Render professional marketing posters from your product directives."
        actions={
          <div className="flex items-center gap-2">
            <StatBadge label="Pillow Render Engine" variant="neutral" />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Poster Directives */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 space-y-6 premium-card relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
               <ImageIcon className="w-24 h-24" />
            </div>
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="p-3 bg-slate-900 rounded-xl shadow-lg">
                <Sparkles className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-slate-900 uppercase tracking-widest">Poster Brief</h3>
                <p className="text-sm text-gray-600 font-bold uppercase tracking-tight">Image Synthesis</p>
              </div>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Company</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Brand name..."
                    value={formData.company_name}
                    onChange={(e) => setFormData({...formData, company_name: e.target.value})}
                    className="h-11 border-slate-200 bg-slate-50 pl-10 rounded-xl focus:bg-white transition-all font-bold text-sm"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Product</Label>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input 
                    placeholder="Product name..."
                    value={formData.product_name}
                    onChange={(e) => setFormData({...formData, product_name: e.target.value})}
                    className="h-11 border-slate-200 bg-slate-50 pl-10 rounded-xl focus:bg-white transition-all font-bold text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Offer Details</Label>
                <Textarea 
                  placeholder="What is the special offer?"
                  value={formData.offer_details}
                  onChange={(e) => setFormData({...formData, offer_details: e.target.value})}
                  className="min-h-[80px] border-slate-200 bg-slate-50 rounded-xl focus:bg-white transition-all font-medium text-sm resize-none p-4"
                />
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Contact</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Contact number..."
                      value={formData.contact_number}
                      onChange={(e) => setFormData({...formData, contact_number: e.target.value})}
                      className="h-11 border-slate-200 bg-slate-50 pl-10 rounded-xl focus:bg-white transition-all font-bold text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Business email..."
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="h-11 border-slate-200 bg-slate-50 pl-10 rounded-xl focus:bg-white transition-all font-bold text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Color Theme</Label>
                  <div className="space-y-3">
                    <Select 
                      value={formData.poster_color} 
                      onValueChange={(value) => setFormData({...formData, poster_color: value})}
                    >
                      <SelectTrigger className="h-11 border-slate-200 bg-slate-50 rounded-xl focus:ring-red-400 font-bold text-sm">
                        <SelectValue placeholder="Color" />
                      </SelectTrigger>
                      <SelectContent className="rounded-xl">
                        {["Red", "Blue", "Green", "Purple", "Orange", "Custom"].map(color => (
                          <SelectItem key={color} value={color} className="text-sm font-medium">
                            {color}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {formData.poster_color === "Custom" && (
                      <div className="flex gap-2 items-center h-11 px-3 border border-slate-200 bg-slate-50 rounded-xl animate-in fade-in slide-in-from-top-2">
                        <input 
                          type="color" 
                          value={customColor}
                          onChange={(e) => setCustomColor(e.target.value)}
                          className="w-8 h-8 rounded-md cursor-pointer border-none bg-transparent"
                        />
                        <span className="text-xs font-bold text-slate-600 uppercase">{customColor}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Poster Style</Label>
                  <Select 
                    value={formData.poster_style} 
                    onValueChange={(value) => setFormData({...formData, poster_style: value})}
                  >
                    <SelectTrigger className="h-11 border-slate-200 bg-slate-50 rounded-xl focus:ring-red-400 font-bold text-sm">
                      <SelectValue placeholder="Style" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl">
                      {["Minimal", "Modern", "Bold", "Festival", "Corporate"].map(style => (
                        <SelectItem key={style} value={style} className="text-sm font-medium">
                          {style}
                        </SelectItem>
                      ))}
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
                    Rendering...
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-5 h-5 mr-2" /> 
                    Generate Poster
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
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Renderer Status</p>
             </div>
             <p className="text-xs font-bold leading-relaxed text-slate-300">Pillow Engine v11.3 is active. Resolution: <span className="text-white">800x1200</span>.</p>
          </div>
        </div>

        {/* Preview Area */}
        <div className="lg:col-span-8">
          {isLoading ? (
            <div className="h-full min-h-[600px] bg-white border border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center">
              <div className="flex items-center justify-center py-6">
                <div className="animate-spin h-6 w-6 border-2 border-red-500 border-t-transparent rounded-full" />
              </div>
              <p className="text-sm font-medium text-slate-500 mt-4 animate-pulse">Aura is rendering your marketing asset...</p>
            </div>
          ) : !result ? (
            <div className="h-full min-h-[600px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-12 text-center group">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-slate-100 mb-6 group-hover:scale-105 transition-transform">
                <ImageIcon className="w-8 h-8 text-slate-200" />
              </div>
              <h3 className="text-lg font-semibold text-slate-400 mb-2">Canvas Standby</h3>
              <p className="text-sm text-slate-400 max-w-[280px]">Fill out the brief to initialize the automated poster renderer.</p>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full">
                <img 
                  src={`http://localhost:8000${result.image_url}`} 
                  alt="Generated Poster" 
                  className="w-full h-auto rounded-xl shadow-inner border border-slate-100"
                />
              </div>
              
              <div className="flex gap-4 w-full max-w-lg">
                <Button 
                  onClick={downloadPoster}
                  className="flex-1 h-12 font-bold uppercase tracking-widest bg-slate-900 text-white hover:bg-black"
                >
                  <Download className="w-5 h-5 mr-2" /> Download PNG
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setResult(null)}
                  className="h-12 px-6 font-bold uppercase tracking-widest border-slate-200"
                >
                  Clear
                </Button>
                {result.poster_id && (
                  <Button 
                    variant="destructive"
                    onClick={(e) => handleDelete(e, result.poster_id)}
                    className="h-12 px-4"
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Poster History */}
      {history.length > 0 && (
        <div className="mt-12 space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg">
              <History className="w-5 h-5 text-slate-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Render History</h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {history.map((poster) => (
              <div 
                key={poster.poster_id} 
                className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden group cursor-pointer hover:border-red-400 transition-all"
                onClick={() => setResult(poster)}
              >
                <div className="aspect-[2/3] relative overflow-hidden bg-slate-100">
                  <img 
                    src={`http://localhost:8000${poster.image_url}`} 
                    alt={poster.product_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <ExternalLink className="w-6 h-6 text-white" />
                    <button 
                      onClick={(e) => handleDelete(e, poster.poster_id)}
                      className="p-2 bg-red-500 hover:bg-red-600 rounded-full text-white transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest truncate">{poster.company_name}</p>
                  <p className="text-xs font-bold text-slate-900 truncate">{poster.product_name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PosterGenerator;
