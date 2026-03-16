import { useState, useEffect } from "react";
import { campaignService } from "@/services/api";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  ExternalLink,
  Filter,
  ArrowUpDown,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { PageHeader } from "@/components/ui/PageHeader";
import { StatBadge } from "@/components/ui/StatBadge";
import { toast as hotToast } from "react-hot-toast";

interface Campaign {
  _id: string;
  campaign_id?: string;
  company_id?: string;
  campaign_name?: string;
  platform?: string;
  daily_budget: number;
  start_date: string;
  status: string;
}

const CampaignDashboard = () => {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null);
  const [formData, setFormData] = useState({
    company_id: "",
    campaign_name: "",
    platform: "Facebook",
    daily_budget: 0,
    status: "active"
  });
  const { toast } = useToast();

  const fetchCampaigns = async () => {
    setIsLoading(true);
    try {
      const data = await campaignService.listCampaigns();
      setCampaigns(data);
    } catch (error) {
      toast({ title: "Error", description: "Failed to fetch campaigns", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const handleCreateOrUpdate = async () => {
    try {
      if (editingCampaign) {
        await campaignService.updateCampaign(editingCampaign._id, formData);
        hotToast.success("Campaign updated");
        toast({ title: "Success", description: "Campaign updated successfully" });
      } else {
        await campaignService.createCampaign(formData);
        hotToast.success("Campaign created successfully");
        toast({ title: "Success", description: "Campaign created successfully" });
      }
      setIsDialogOpen(false);
      setEditingCampaign(null);
      setFormData({
        company_id: "",
        campaign_name: "",
        platform: "Facebook",
        daily_budget: 0,
        status: "active"
      });
      fetchCampaigns();
    } catch (error) {
      toast({ title: "Error", description: "Failed to save campaign", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this campaign?")) return;
    try {
      await campaignService.deleteCampaign(id);
      hotToast.success("Campaign deleted");
      toast({ title: "Success", description: "Campaign deleted successfully" });
      fetchCampaigns();
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete campaign", variant: "destructive" });
    }
  };

  const openEditDialog = (campaign: Campaign) => {
    setEditingCampaign(campaign);
    setFormData({
      company_id: campaign.company_id,
      campaign_name: campaign.campaign_name,
      platform: campaign.platform,
      daily_budget: campaign.daily_budget,
      status: campaign.status
    });
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader 
        title="Campaign Management"
        description="Oversee and optimize your multi-channel marketing campaigns."
        actions={
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { setEditingCampaign(null); setFormData({ company_id: "", campaign_name: "", platform: "Facebook", daily_budget: 0, status: "active" }); }} className="font-bold text-xs uppercase tracking-widest">
                <Plus className="w-4 h-4 mr-2" /> Create Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl">
              <DialogHeader>
                <DialogTitle>{editingCampaign ? "Edit Campaign" : "Create New Campaign"}</DialogTitle>
              </DialogHeader>
              <div className="grid gap-6 py-6">
                <div className="grid gap-2">
                  <Label htmlFor="campaign_name">Campaign Name</Label>
                  <Input 
                    id="campaign_name" 
                    value={formData.campaign_name} 
                    onChange={(e) => setFormData({...formData, campaign_name: e.target.value})}
                    placeholder="Summer Sale 2024"
                    className="rounded-xl border-slate-200"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="company_id">Company ID</Label>
                  <Input 
                    id="company_id" 
                    value={formData.company_id} 
                    onChange={(e) => setFormData({...formData, company_id: e.target.value})}
                    placeholder="COMP-123"
                    className="rounded-xl border-slate-200"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="platform">Platform</Label>
                  <Select 
                    value={formData.platform} 
                    onValueChange={(value) => setFormData({...formData, platform: value})}
                  >
                    <SelectTrigger className="rounded-xl border-slate-200">
                      <SelectValue placeholder="Select platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Facebook">Facebook</SelectItem>
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                      <SelectItem value="Twitter">Twitter</SelectItem>
                      <SelectItem value="Google Ads">Google Ads</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="daily_budget">Daily Budget (USD)</Label>
                  <Input 
                    id="daily_budget" 
                    type="number"
                    value={formData.daily_budget} 
                    onChange={(e) => setFormData({...formData, daily_budget: parseFloat(e.target.value)})}
                    placeholder="100.00"
                    className="rounded-xl border-slate-200"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={formData.status} 
                    onValueChange={(value) => setFormData({...formData, status: value})}
                  >
                    <SelectTrigger className="rounded-xl border-slate-200">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="paused">Paused</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="rounded-xl">Cancel</Button>
                <Button onClick={handleCreateOrUpdate} className="bg-slate-900 text-white hover:bg-black rounded-xl">
                  {editingCampaign ? "Update Campaign" : "Create Campaign"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search campaigns..." 
              className="pl-10 h-10 border-slate-200 rounded-xl bg-white focus:bg-white transition-all"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="font-bold text-[10px] uppercase tracking-widest">
              <Filter className="w-3.5 h-3.5 mr-2" /> Filter
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader className="bg-gray-50">
              <TableRow className="hover:bg-transparent border-b border-gray-200">
                <TableHead className="w-[250px] text-sm font-medium text-gray-600 px-4 py-3 pl-8">Campaign Name</TableHead>
                <TableHead className="text-sm font-medium text-gray-600 px-4 py-3">Platform</TableHead>
                <TableHead className="text-sm font-medium text-gray-600 px-4 py-3">Budget</TableHead>
                <TableHead className="text-sm font-medium text-gray-600 px-4 py-3">Start Date</TableHead>
                <TableHead className="text-sm font-medium text-gray-600 px-4 py-3">Status</TableHead>
                <TableHead className="text-sm font-medium text-gray-600 px-4 py-3 text-right pr-8">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-64 text-center border-b border-gray-200">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-slate-300" />
                  </TableCell>
                </TableRow>
              ) : campaigns.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-64 text-center border-b border-gray-200">
                    <div className="space-y-2">
                      <p className="text-slate-400 font-medium">No campaigns found</p>
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Initialize your first strategy to begin.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                campaigns.map((campaign) => (
                  <TableRow key={campaign._id} className="hover:bg-gray-50 transition-colors border-b border-gray-200 group">
                    <TableCell className="px-4 py-3 pl-8">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{campaign.campaign_name}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{campaign.company_id}</span>
                      </div>
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <StatBadge label={campaign.platform} variant="outline" className="bg-white" />
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <span className="text-sm font-bold text-slate-900">${campaign.daily_budget.toLocaleString()}</span>
                      <span className="text-[10px] font-bold text-slate-400 ml-1">/day</span>
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <span className="text-sm font-medium text-slate-600">
                        {new Date(campaign.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3">
                      <StatBadge 
                        label={campaign.status} 
                        variant={campaign.status === "active" ? "success" : campaign.status === "paused" ? "warning" : "secondary"} 
                      />
                    </TableCell>
                    <TableCell className="px-4 py-3 text-right pr-8">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 rounded-lg hover:bg-slate-100">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="rounded-xl">
                          <DropdownMenuItem onClick={() => openEditDialog(campaign)} className="text-xs font-bold gap-2">
                            <Edit2 className="w-3.5 h-3.5" /> Edit Details
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-xs font-bold gap-2">
                            <ExternalLink className="w-3.5 h-3.5" /> View Performance
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDelete(campaign._id)} className="text-xs font-bold gap-2 text-red-600 focus:text-red-600">
                            <Trash2 className="w-3.5 h-3.5" /> Delete Campaign
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default CampaignDashboard;
