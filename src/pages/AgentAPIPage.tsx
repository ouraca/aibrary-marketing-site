import { useState } from 'react'
import { motion } from 'framer-motion'
import { Bot, Code, Key, Webhook, ChevronDown, ChevronUp, Copy, Check, Terminal, FileText, Settings } from 'lucide-react'
import { mockAPIEndpoints, mockAgents } from '@/data/mockData'
import GradientBackground from '@/components/GradientBackground'
import type { APIEndpoint } from '@/types'

function EndpointCard({ endpoint, index }: { endpoint: APIEndpoint; index: number }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyExample = (example: Record<string, unknown>) => {
    navigator.clipboard.writeText(JSON.stringify(example, null, 2))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const methodColors: Record<string, string> = {
    GET: 'bg-emerald-500/20 text-emerald-400',
    POST: 'bg-primary-500/20 text-primary-400',
    PUT: 'bg-amber-500/20 text-amber-400',
    DELETE: 'bg-red-500/20 text-red-400',
    PATCH: 'bg-purple-500/20 text-purple-400',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card overflow-hidden"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-center gap-4">
          <span className={`px-3 py-1 rounded-lg text-xs font-bold ${methodColors[endpoint.method] || 'bg-white/10 text-slate-400'}`}>
            {endpoint.method}
          </span>
          <code className="text-white font-mono text-sm">{endpoint.path}</code>
        </div>
        <div className="flex items-center gap-3">
          {endpoint.authRequired && (
            <span className="px-2 py-1 rounded bg-amber-500/10 text-amber-400 text-xs">需认证</span>
          )}
          {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </div>
      </button>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="px-6 pb-6 border-t border-white/5"
        >
          <p className="text-slate-400 text-sm mt-4 mb-4">{endpoint.description}</p>

          {endpoint.parameters && endpoint.parameters.length > 0 && (
            <div className="mb-4">
              <h4 className="text-white font-medium text-sm mb-3 flex items-center gap-2">
                <Settings className="w-4 h-4 text-primary-400" />
                参数
              </h4>
              <div className="bg-white/5 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-2 px-4 text-slate-400 font-medium">参数名</th>
                      <th className="text-left py-2 px-4 text-slate-400 font-medium">类型</th>
                      <th className="text-left py-2 px-4 text-slate-400 font-medium">必填</th>
                      <th className="text-left py-2 px-4 text-slate-400 font-medium">说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    {endpoint.parameters.map((param) => (
                      <tr key={param.name} className="border-b border-white/5 last:border-0">
                        <td className="py-2 px-4 text-primary-400 font-mono">{param.name}</td>
                        <td className="py-2 px-4 text-slate-300">{param.type}</td>
                        <td className="py-2 px-4">
                          {param.required ? (
                            <span className="text-red-400">是</span>
                          ) : (
                            <span className="text-slate-500">否</span>
                          )}
                        </td>
                        <td className="py-2 px-4 text-slate-400">{param.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {endpoint.responses && endpoint.responses.length > 0 && (
            <div>
              <h4 className="text-white font-medium text-sm mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary-400" />
                响应
              </h4>
              {endpoint.responses.map((response) => (
                <div key={response.status} className="mb-3 last:mb-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      response.status < 300 ? 'bg-emerald-500/20 text-emerald-400' :
                      response.status < 400 ? 'bg-amber-500/20 text-amber-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {response.status}
                    </span>
                    <span className="text-slate-400 text-sm">{response.description}</span>
                  </div>
                  {response.example && (
                    <div className="relative bg-slate-900 rounded-lg p-4">
                      <button
                        onClick={() => copyExample(response.example!)}
                        className="absolute top-2 right-2 p-2 rounded hover:bg-white/10 transition-colors"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                      </button>
                      <pre className="text-sm text-slate-300 overflow-x-auto">
                        <code>{JSON.stringify(response.example, null, 2)}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  )
}

function AgentCard({ agent, index }: { agent: typeof mockAgents[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="glass-card p-6 hover:bg-white/[0.07] transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center">
          <Bot className="w-6 h-6 text-primary-400" />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          agent.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' :
          agent.status === 'inactive' ? 'bg-slate-500/20 text-slate-400' :
          'bg-amber-500/20 text-amber-400'
        }`}>
          {agent.status === 'active' ? '运行中' : agent.status === 'inactive' ? '已停用' : '审核中'}
        </span>
      </div>
      <h3 className="text-white font-semibold mb-2">{agent.name}</h3>
      <p className="text-slate-400 text-sm mb-4">{agent.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {agent.capabilities.map((cap) => (
          <span key={cap} className="px-2 py-1 rounded bg-white/5 text-slate-400 text-xs">
            {cap}
          </span>
        ))}
      </div>
      <div className="text-slate-500 text-xs">
        <div className="flex items-center gap-2 mb-1">
          <Terminal className="w-3 h-3" />
          {agent.totalRequests.toLocaleString()} 次调用
        </div>
        {agent.lastUsedAt && (
          <div>最后使用: {new Date(agent.lastUsedAt).toLocaleDateString('zh-CN')}</div>
        )}
      </div>
    </motion.div>
  )
}

export default function AgentAPIPage() {
  const [activeTab, setActiveTab] = useState<'docs' | 'agents'>('docs')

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
              <Bot className="w-4 h-4" />
              Agent 自动化接口
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              让 Agent 成为你的
              <span className="gradient-text"> 营销引擎</span>
            </h1>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              标准化 API 接口，支持各类 AI Agent 接入并执行自动化营销任务
            </p>
          </motion.div>
        </div>
      </GradientBackground>

      <div className="container-wide section-padding py-12">
        {/* Quick Start */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 mb-12"
        >
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Key className="w-5 h-5 text-primary-400" />
            快速开始
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Key,
                title: '获取 API Key',
                description: '注册账户并在控制台生成 API Key，用于认证所有请求',
              },
              {
                icon: Code,
                title: '调用接口',
                description: '使用标准的 REST API 创建推广链接、查询数据或触发 Agent 任务',
              },
              {
                icon: Webhook,
                title: '配置 Webhook',
                description: '设置回调地址，实时接收转化事件和佣金结算通知',
              },
            ].map((step) => (
              <div key={step.title} className="text-center">
                <div className="w-12 h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-6 h-6 text-primary-400" />
                </div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('docs')}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'docs'
                ? 'bg-primary-500 text-white'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Code className="w-4 h-4 inline mr-2" />
            API 文档
          </button>
          <button
            onClick={() => setActiveTab('agents')}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'agents'
                ? 'bg-primary-500 text-white'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Bot className="w-4 h-4 inline mr-2" />
            已接入 Agent
          </button>
        </div>

        {/* Content */}
        {activeTab === 'docs' ? (
          <div className="space-y-4">
            <div className="glass-card p-6 mb-6">
              <h3 className="text-white font-semibold mb-4">认证方式</h3>
              <p className="text-slate-400 text-sm mb-4">
                所有 API 请求需要在 Header 中携带 API Key：
              </p>
              <div className="bg-slate-900 rounded-lg p-4">
                <code className="text-sm text-slate-300">
                  Authorization: Bearer {'<your_api_key>'}
                </code>
              </div>
            </div>
            {mockAPIEndpoints.map((endpoint, index) => (
              <EndpointCard key={endpoint.id} endpoint={endpoint} index={index} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockAgents.map((agent, index) => (
              <AgentCard key={agent.id} agent={agent} index={index} />
            ))}
          </div>
        )}

        {/* Code Example */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 mt-12"
        >
          <h2 className="text-xl font-bold text-white mb-6">代码示例</h2>
          <div className="bg-slate-900 rounded-lg p-6 overflow-x-auto">
            <pre className="text-sm text-slate-300">
              <code>{`// 创建推广链接
const response = await fetch('https://api.aibrary.ai/v1/affiliate/links', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer your_api_key',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    product_url: 'https://aibrary.ai/premium',
    short_code: 'my-campaign',
    campaign_id: 'camp_123',
  }),
});

const data = await response.json();
console.log(data.short_url); // https://aib.co/my-campaign

// 触发 Agent 任务
const taskResponse = await fetch('https://api.aibrary.ai/v1/agents/agent_123/tasks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer your_api_key',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    task_type: 'content',
    payload: {
      product: 'Aibrary Premium',
      audience: 'developers',
      tone: 'professional',
    },
  }),
});`}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
