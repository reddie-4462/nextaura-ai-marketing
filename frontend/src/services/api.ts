import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";

const API_URL = "http://localhost:8000/api/v1";

const apiClient = axios.create({
  baseURL: API_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token || localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      useAuthStore.getState().logout();
      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export const authService = {
  async login(credentials: any) {
    const formData = new URLSearchParams();
    formData.append("username", credentials.email || credentials.username);
    formData.append("password", credentials.password);
    
    const response = await apiClient.post("/auth/login", formData, {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    return response.data;
  },

  async register(data: any) {
    const response = await apiClient.post("/auth/register", data);
    return response.data;
  },

  async getMe() {
    const response = await apiClient.get("/auth/me");
    return response.data;
  }
};

export const campaignService = {
  async generateCampaign(data: any) {
    const response = await apiClient.post("/campaign/generate", data);
    return response.data;
  },

  async createCampaign(data: any) {
    const response = await apiClient.post("/campaign/create", data);
    return response.data;
  },

  async listCampaigns() {
    const response = await apiClient.get("/campaign/list");
    return response.data;
  },

  async updateCampaign(campaignId: string, data: any) {
    const response = await apiClient.put("/campaign/update", {
      campaign_id: campaignId,
      update_data: data
    });
    return response.data;
  },

  async deleteCampaign(campaignId: string) {
    const response = await apiClient.delete("/campaign/delete", {
      data: { campaign_id: campaignId }
    });
    return response.data;
  }
};

export const contentService = {
  async generateContent(data: any) {
    const response = await apiClient.post("/content/generate", data);
    return response.data;
  },

  async generatePoster(data: any) {
    const response = await apiClient.post("/content/poster/generate", data);
    return response.data;
  },

  async getPosterHistory() {
    const response = await apiClient.get("/content/poster/history");
    return response.data;
  },

  async deletePoster(posterId: string) {
    const response = await apiClient.delete(`/content/poster/${posterId}`);
    return response.data;
  }
};

export const competitorService = {
  async analyzeCompetitor(data: any) {
    const response = await apiClient.post("/competitors/analyze", data);
    return response.data;
  }
};

export const supportService = {
  async chatSupport(data: any) {
    const response = await apiClient.post("/support/chat", data);
    return response.data;
  }
};

export const feedbackService = {
  async submitFeedback(data: any) {
    const response = await apiClient.post("/feedback/", data);
    return response.data;
  },

  async getFeedback(params?: any) {
    const response = await apiClient.get("/feedback/", { params });
    return response.data;
  },

  async getSummary() {
    const response = await apiClient.get("/feedback/summary");
    return response.data;
  }
};

export const analyticsService = {
  async getAnalytics() {
    const response = await apiClient.get("/analytics/");
    return response.data;
  },

  async generateReport() {
    const response = await apiClient.get("/analytics/report");
    return response.data;
  }
};

export default apiClient;
