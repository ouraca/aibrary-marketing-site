export interface AffiliateLink {
  id: string
  userId: string
  userName: string
  userAvatar?: string
  productName: string
  productUrl: string
  shortCode: string
  clicks: number
  conversions: number
  revenue: number
  commission: number
  status: 'active' | 'paused' | 'expired'
  createdAt: string
  updatedAt: string
}

export interface LeaderboardEntry {
  rank: number
  userId: string
  userName: string
  userAvatar?: string
  totalClicks: number
  totalConversions: number
  totalRevenue: number
  totalCommission: number
  conversionRate: number
  country?: string
  badge?: string
  trend: 'up' | 'down' | 'stable'
  weeklyGrowth: number
}

export interface AgentConfig {
  id: string
  name: string
  description: string
  endpoint: string
  capabilities: string[]
  status: 'active' | 'inactive' | 'pending'
  apiKey?: string
  webhookUrl?: string
  createdAt: string
  lastUsedAt?: string
  totalRequests: number
}

export interface MarketingCampaign {
  id: string
  name: string
  description: string
  type: 'affiliate' | 'content' | 'social' | 'email'
  status: 'draft' | 'active' | 'paused' | 'completed'
  targetAudience: string
  budget: number
  spent: number
  clicks: number
  conversions: number
  revenue: number
  startDate: string
  endDate?: string
  createdAt: string
  updatedAt: string
}

export interface DashboardStats {
  totalRevenue: number
  totalClicks: number
  totalConversions: number
  conversionRate: number
  activeCampaigns: number
  activeAgents: number
  topPerformers: LeaderboardEntry[]
  recentTransactions: Transaction[]
  revenueChart: ChartDataPoint[]
}

export interface Transaction {
  id: string
  type: 'commission' | 'withdrawal' | 'bonus'
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  description: string
  createdAt: string
}

export interface ChartDataPoint {
  date: string
  value: number
  label?: string
}

export interface APIEndpoint {
  id: string
  name: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  path: string
  description: string
  parameters?: APIParameter[]
  responses?: APIResponse[]
  authRequired: boolean
}

export interface APIParameter {
  name: string
  type: string
  required: boolean
  description: string
  example?: string
}

export interface APIResponse {
  status: number
  description: string
  example?: Record<string, unknown>
}
