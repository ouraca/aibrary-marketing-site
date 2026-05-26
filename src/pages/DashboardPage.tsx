import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, TrendingUp, DollarSign, MousePointer, ShoppingCart, ArrowDownRight } from 'lucide-react'
import { mockDashboardStats } from '@/data/mockData'
import { formatCurrency, formatDate } from '@/lib/utils'
import GradientBackground from '@/components/GradientBackground'
import StatCard from '@/components/StatCard'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function DashboardPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d')

  if (!mockDashboardStats) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-slate-400">加载中...</div>
      </div>
    )
  }

  const stats = mockDashboardStats

  return (
    <div>
      <GradientBackground className="py-20">
        <div className="container-wide section-padding">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-sm font-medium mb-6">
              <LayoutDashboard className="w-4 h-4" />
              数据看板
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              实时追踪你的
              <span className="gradient-text"> 营销表现</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              全方位数据可视化，追踪收益、转化率和营销活动效果
            </p>
          </motion.div>
        </div>
      </GradientBackground>

      <div className="container-wide section-padding py-12">
        {/* Time Range Selector */}
        <div className="flex justify-end mb-8">
          <div className="flex gap-2">
            {(['7d', '30d', '90d', 'all'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  timeRange === range
                    ? 'bg-primary-500 text-white'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {range === '7d' ? '7天' : range === '30d' ? '30天' : range === '90d' ? '90天' : '全部'}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            title="总收益"
            value={stats.totalRevenue}
            icon={DollarSign}
            isCurrency
            trend={15.2}
          />
          <StatCard
            title="总点击"
            value={stats.totalClicks}
            icon={MousePointer}
            trend={12.5}
          />
          <StatCard
            title="总转化"
            value={stats.totalConversions}
            icon={ShoppingCart}
            trend={8.3}
          />
          <StatCard
            title="转化率"
            value={stats.conversionRate}
            icon={TrendingUp}
            suffix="%"
            trend={3.1}
          />
        </div>

        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 mb-8"
        >
          <h2 className="text-lg font-semibold text-white mb-6">收益趋势</h2>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.revenueChart}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="date"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value: number) => [formatCurrency(value), '收益']}
                />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#0ea5e9"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-6">Top 5 表现者</h2>
            <div className="space-y-4">
              {stats.topPerformers.map((performer, index) => (
                <div
                  key={performer.userId}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      index === 0 ? 'bg-primary-500 text-white' :
                      index === 1 ? 'bg-accent-500 text-white' :
                      index === 2 ? 'bg-emerald-500 text-white' :
                      'bg-white/10 text-slate-400'
                    }`}>
                      {performer.rank}
                    </div>
                    <div>
                      <div className="text-white font-medium">{performer.userName}</div>
                      <div className="text-slate-500 text-sm">{performer.country}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-primary-400 font-semibold">
                      {formatCurrency(performer.totalRevenue)}
                    </div>
                    <div className="text-slate-500 text-sm">
                      {performer.conversionRate}% 转化率
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <h2 className="text-lg font-semibold text-white mb-6">最近交易</h2>
            <div className="space-y-4">
              {stats.recentTransactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      tx.type === 'commission' ? 'bg-primary-500/20' :
                      tx.type === 'bonus' ? 'bg-accent-500/20' :
                      'bg-amber-500/20'
                    }`}>
                      {tx.type === 'commission' ? (
                        <DollarSign className="w-5 h-5 text-primary-400" />
                      ) : tx.type === 'bonus' ? (
                        <TrendingUp className="w-5 h-5 text-accent-400" />
                      ) : (
                        <ArrowDownRight className="w-5 h-5 text-amber-400" />
                      )}
                    </div>
                    <div>
                      <div className="text-white font-medium">{tx.description}</div>
                      <div className="text-slate-500 text-sm">
                        {formatDate(tx.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold ${
                      tx.type === 'withdrawal' ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {tx.type === 'withdrawal' ? '-' : '+'}{formatCurrency(tx.amount)}
                    </div>
                    <div className={`text-xs ${
                      tx.status === 'completed' ? 'text-emerald-400' :
                      tx.status === 'pending' ? 'text-amber-400' :
                      'text-red-400'
                    }`}>
                      {tx.status === 'completed' ? '已完成' : tx.status === 'pending' ? '处理中' : '失败'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Campaigns Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 mt-8"
        >
          <h2 className="text-lg font-semibold text-white mb-6">活动概览</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white/5 rounded-lg">
              <div className="text-3xl font-bold text-primary-400 mb-2">
                {stats.activeCampaigns}
              </div>
              <div className="text-slate-400 text-sm">进行中活动</div>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-lg">
              <div className="text-3xl font-bold text-accent-400 mb-2">
                {stats.activeAgents}
              </div>
              <div className="text-slate-400 text-sm">活跃 Agent</div>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-lg">
              <div className="text-3xl font-bold text-emerald-400 mb-2">
                {(stats.totalConversions / stats.totalClicks * 100).toFixed(2)}%
              </div>
              <div className="text-slate-400 text-sm">平均转化率</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
