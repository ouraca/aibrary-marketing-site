import { motion } from 'framer-motion'
import { type LucideIcon } from 'lucide-react'
import { formatNumber, formatCurrency } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: number
  prefix?: string
  suffix?: string
  icon: LucideIcon
  trend?: number
  isCurrency?: boolean
  delay?: number
}

export default function StatCard({
  title,
  value,
  prefix = '',
  suffix = '',
  icon: Icon,
  trend,
  isCurrency = false,
  delay = 0,
}: StatCardProps) {
  const displayValue = isCurrency ? formatCurrency(value) : formatNumber(value)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 hover:bg-white/[0.07] transition-colors"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-400" />
        </div>
        {trend !== undefined && (
          <span
            className={`text-sm font-medium ${
              trend >= 0 ? 'text-emerald-400' : 'text-red-400'
            }`}
          >
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white">
        {prefix}{displayValue}{suffix}
      </p>
    </motion.div>
  )
}
