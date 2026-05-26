import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link2, Plus, Copy, ExternalLink, BarChart3, DollarSign, MousePointer, ShoppingCart } from 'lucide-react'
import { mockAffiliateLinks } from '@/data/mockData'
import { formatNumber, formatCurrency } from '@/lib/utils'
import GradientBackground from '@/components/GradientBackground'
import StatCard from '@/components/StatCard'
import type { AffiliateLink } from '@/types'

function LinkCard({ link, index }: { link: AffiliateLink; index: number }) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`https://aib.co/${link.shortCode}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card p-6 hover:bg-white/[0.07] transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white font-semibold mb-1">{link.productName}</h3>
          <a
            href={link.productUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-500 text-sm flex items-center gap-1 hover:text-primary-400 transition-colors"
          >
            {link.productUrl}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${
          link.status === 'active'
            ? 'bg-emerald-500/20 text-emerald-400'
            : link.status === 'paused'
            ? 'bg-amber-500/20 text-amber-400'
            : 'bg-slate-500/20 text-slate-400'
        }`}>
          {link.status === 'active' ? '进行中' : link.status === 'paused' ? '已暂停' : '已过期'}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 p-3 bg-white/5 rounded-lg">
        <code className="text-primary-400 text-sm flex-1">https://aib.co/{link.shortCode}</code>
        <button
          onClick={copyToClipboard}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          <Copy className="w-4 h-4 text-slate-300" />
        </button>
        {copied && <span className="text-emerald-400 text-xs">已复制</span>}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <div className="text-slate-500 text-xs mb-1">点击</div>
          <div className="text-white font-semibold">{formatNumber(link.clicks)}</div>
        </div>
        <div>
          <div className="text-slate-500 text-xs mb-1">转化</div>
          <div className="text-white font-semibold">{formatNumber(link.conversions)}</div>
        </div>
        <div>
          <div className="text-slate-500 text-xs mb-1">收益</div>
          <div className="text-primary-400 font-semibold">{formatCurrency(link.revenue)}</div>
        </div>
        <div>
          <div className="text-slate-500 text-xs mb-1">佣金</div>
          <div className="text-accent-400 font-semibold">{formatCurrency(link.commission)}</div>
        </div>
      </div>
    </motion.div>
  )
}

export default function AffiliatePage() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const totalClicks = mockAffiliateLinks.reduce((sum, l) => sum + l.clicks, 0)
  const totalConversions = mockAffiliateLinks.reduce((sum, l) => sum + l.conversions, 0)
  const totalRevenue = mockAffiliateLinks.reduce((sum, l) => sum + l.revenue, 0)
  const totalCommission = mockAffiliateLinks.reduce((sum, l) => sum + l.commission, 0)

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
              <Link2 className="w-4 h-4" />
              外链变现
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              一键生成<span className="gradient-text">追踪链接</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              创建推广链接，追踪每一次点击与转化，佣金实时结算
            </p>
          </motion.div>
        </div>
      </GradientBackground>

      <div className="container-wide section-padding py-12">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard title="总点击" value={totalClicks} icon={MousePointer} trend={12.5} />
          <StatCard title="总转化" value={totalConversions} icon={ShoppingCart} trend={8.3} />
          <StatCard title="总收益" value={totalRevenue} icon={BarChart3} isCurrency trend={15.2} />
          <StatCard title="总佣金" value={totalCommission} icon={DollarSign} isCurrency trend={10.7} />
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-semibold text-white">我的推广链接</h2>
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            创建链接
          </button>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockAffiliateLinks.map((link, index) => (
            <LinkCard key={link.id} link={link} index={index} />
          ))}
        </div>

        {/* How It Works */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-white mb-8">变现流程</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Link2,
                title: '创建链接',
                description: '输入产品 URL，系统自动生成带追踪参数的短链接和专属推广代码',
              },
              {
                icon: ExternalLink,
                title: '分享推广',
                description: '通过社交媒体、博客、邮件等渠道分享你的专属链接',
              },
              {
                icon: DollarSign,
                title: '获得佣金',
                description: '用户通过链接完成购买，佣金自动计入你的账户',
              },
            ].map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 max-w-md w-full mx-4"
          >
            <h2 className="text-xl font-bold text-white mb-6">创建推广链接</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-slate-400 mb-2">产品 URL</label>
                <input
                  type="url"
                  placeholder="https://aibrary.ai/premium"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">自定义短码（可选）</label>
                <input
                  type="text"
                  placeholder="my-link"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-primary-500"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 btn-secondary"
                >
                  取消
                </button>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 btn-primary"
                >
                  创建
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
