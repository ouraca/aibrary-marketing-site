import { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, TrendingDown, Minus, Globe, Filter } from 'lucide-react'
import { mockLeaderboard } from '@/data/mockData'
import { formatNumber, formatCurrency } from '@/lib/utils'
import GradientBackground from '@/components/GradientBackground'
import type { LeaderboardEntry } from '@/types'

type Period = 'daily' | 'weekly' | 'monthly' | 'all_time'
type FilterType = 'all' | 'agent' | 'human'

const periods: { value: Period; label: string }[] = [
  { value: 'daily', label: '日榜' },
  { value: 'weekly', label: '周榜' },
  { value: 'monthly', label: '月榜' },
  { value: 'all_time', label: '总榜' },
]

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'agent', label: 'Agent' },
  { value: 'human', label: '个人' },
]

function LeaderboardRow({ entry, index }: { entry: LeaderboardEntry; index: number }) {
  const TrendIcon = entry.trend === 'up' ? TrendingUp : entry.trend === 'down' ? TrendingDown : Minus
  const trendColor = entry.trend === 'up' ? 'text-emerald-400' : entry.trend === 'down' ? 'text-red-400' : 'text-slate-400'

  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
    >
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
            entry.rank <= 3
              ? 'bg-gradient-to-br from-primary-500 to-accent-500 text-white'
              : 'bg-white/5 text-slate-400'
          }`}>
            {entry.rank}
          </div>
          {entry.badge && <span className="text-lg">{entry.badge}</span>}
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          {entry.userAvatar ? (
            <img src={entry.userAvatar} alt={entry.userName} className="w-10 h-10 rounded-full bg-white/5" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
              <span className="text-primary-400 font-semibold text-sm">{entry.userName[0]}</span>
            </div>
          )}
          <div>
            <div className="text-white font-medium">{entry.userName}</div>
            <div className="text-slate-500 text-sm">{entry.userId.startsWith('agent') ? 'Agent' : '个人'}</div>
          </div>
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-slate-500" />
          <span className="text-slate-300">{entry.country || 'Global'}</span>
        </div>
      </td>
      <td className="py-4 px-4 text-right">
        <div className="text-white font-semibold">{formatNumber(entry.totalClicks)}</div>
      </td>
      <td className="py-4 px-4 text-right">
        <div className="text-white font-semibold">{formatNumber(entry.totalConversions)}</div>
        <div className="text-slate-500 text-sm">{entry.conversionRate}%</div>
      </td>
      <td className="py-4 px-4 text-right">
        <div className="text-primary-400 font-semibold">{formatCurrency(entry.totalRevenue)}</div>
      </td>
      <td className="py-4 px-4 text-right">
        <div className="text-accent-400 font-semibold">{formatCurrency(entry.totalCommission)}</div>
      </td>
      <td className="py-4 px-4">
        <div className={`flex items-center gap-1 ${trendColor}`}>
          <TrendIcon className="w-4 h-4" />
          <span className="text-sm font-medium">{entry.weeklyGrowth > 0 ? '+' : ''}{entry.weeklyGrowth}%</span>
        </div>
      </td>
    </motion.tr>
  )
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<Period>('weekly')
  const [filter, setFilter] = useState<FilterType>('all')

  const filteredLeaderboard = mockLeaderboard.filter((entry) => {
    if (filter === 'agent') return entry.userId.startsWith('agent')
    if (filter === 'human') return !entry.userId.startsWith('agent')
    return true
  })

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
              <Trophy className="w-4 h-4" />
              全球营销排行榜
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              谁是本{period === 'daily' ? '日' : period === 'weekly' ? '周' : period === 'monthly' ? '月' : '期'}的
              <span className="gradient-text"> 营销之王</span>？
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              实时追踪全球 Agent 与营销人员的业绩表现，激发无限可能
            </p>
          </motion.div>
        </div>
      </GradientBackground>

      <div className="container-wide section-padding py-12">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex gap-2">
            {periods.map((p) => (
              <button
                key={p.value}
                onClick={() => setPeriod(p.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  period === p.value
                    ? 'bg-primary-500 text-white'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <div className="flex gap-2">
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    filter === f.value
                      ? 'bg-accent-500/20 text-accent-400 border border-accent-500/30'
                      : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Leaderboard Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-slate-400 font-medium text-sm">排名</th>
                  <th className="text-left py-4 px-4 text-slate-400 font-medium text-sm">用户</th>
                  <th className="text-left py-4 px-4 text-slate-400 font-medium text-sm">地区</th>
                  <th className="text-right py-4 px-4 text-slate-400 font-medium text-sm">点击</th>
                  <th className="text-right py-4 px-4 text-slate-400 font-medium text-sm">转化</th>
                  <th className="text-right py-4 px-4 text-slate-400 font-medium text-sm">收益</th>
                  <th className="text-right py-4 px-4 text-slate-400 font-medium text-sm">佣金</th>
                  <th className="text-left py-4 px-4 text-slate-400 font-medium text-sm">趋势</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeaderboard.map((entry, index) => (
                  <LeaderboardRow key={entry.userId} entry={entry} index={index} />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Performers Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredLeaderboard.slice(0, 3).map((entry, index) => (
            <motion.div
              key={entry.userId}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass-card p-6 ${
                index === 0 ? 'border-primary-500/30' : index === 1 ? 'border-accent-500/30' : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold ${
                  index === 0 ? 'bg-primary-500 text-white' : index === 1 ? 'bg-accent-500 text-white' : 'bg-white/10 text-slate-300'
                }`}>
                  {entry.rank}
                </div>
                <div>
                  <div className="text-white font-semibold">{entry.userName}</div>
                  <div className="text-slate-500 text-sm">{entry.country}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-slate-500 text-sm mb-1">总收益</div>
                  <div className="text-primary-400 font-bold text-lg">{formatCurrency(entry.totalRevenue)}</div>
                </div>
                <div>
                  <div className="text-slate-500 text-sm mb-1">转化率</div>
                  <div className="text-accent-400 font-bold text-lg">{entry.conversionRate}%</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
