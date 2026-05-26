import { create } from 'zustand'
import type { AffiliateLink, LeaderboardEntry, AgentConfig, DashboardStats, MarketingCampaign } from '@/types'

interface AppState {
  // Affiliate
  affiliateLinks: AffiliateLink[]
  addAffiliateLink: (link: AffiliateLink) => void
  updateAffiliateLink: (id: string, updates: Partial<AffiliateLink>) => void
  
  // Leaderboard
  leaderboard: LeaderboardEntry[]
  setLeaderboard: (entries: LeaderboardEntry[]) => void
  
  // Agents
  agents: AgentConfig[]
  addAgent: (agent: AgentConfig) => void
  updateAgent: (id: string, updates: Partial<AgentConfig>) => void
  removeAgent: (id: string) => void
  
  // Campaigns
  campaigns: MarketingCampaign[]
  addCampaign: (campaign: MarketingCampaign) => void
  updateCampaign: (id: string, updates: Partial<MarketingCampaign>) => void
  
  // Dashboard
  dashboardStats: DashboardStats | null
  setDashboardStats: (stats: DashboardStats) => void
  
  // UI
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  error: string | null
  setError: (error: string | null) => void
}

export const useStore = create<AppState>((set) => ({
  affiliateLinks: [],
  addAffiliateLink: (link) => set((state) => ({ 
    affiliateLinks: [link, ...state.affiliateLinks] 
  })),
  updateAffiliateLink: (id, updates) => set((state) => ({
    affiliateLinks: state.affiliateLinks.map(l => l.id === id ? { ...l, ...updates } : l)
  })),
  
  leaderboard: [],
  setLeaderboard: (entries) => set({ leaderboard: entries }),
  
  agents: [],
  addAgent: (agent) => set((state) => ({ agents: [agent, ...state.agents] })),
  updateAgent: (id, updates) => set((state) => ({
    agents: state.agents.map(a => a.id === id ? { ...a, ...updates } : a)
  })),
  removeAgent: (id) => set((state) => ({
    agents: state.agents.filter(a => a.id !== id)
  })),
  
  campaigns: [],
  addCampaign: (campaign) => set((state) => ({
    campaigns: [campaign, ...state.campaigns]
  })),
  updateCampaign: (id, updates) => set((state) => ({
    campaigns: state.campaigns.map(c => c.id === id ? { ...c, ...updates } : c)
  })),
  
  dashboardStats: null,
  setDashboardStats: (stats) => set({ dashboardStats: stats }),
  
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),
  error: null,
  setError: (error) => set({ error }),
}))
