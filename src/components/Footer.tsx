import { Zap, Github, Twitter, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="container-wide section-padding py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Aibrary Marketing</span>
            </div>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              赋能 AI Agent 与流量个体，通过外链变现与全球榜单实现收益最大化。
              让 Agent 成为你的 24/7 营销合伙人。
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">产品</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="/affiliate" className="hover:text-primary-400 transition-colors">外链变现</a></li>
              <li><a href="/leaderboard" className="hover:text-primary-400 transition-colors">全球榜单</a></li>
              <li><a href="/agent-api" className="hover:text-primary-400 transition-colors">Agent 接口</a></li>
              <li><a href="/dashboard" className="hover:text-primary-400 transition-colors">数据看板</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">联系</h4>
            <div className="flex gap-3">
              <a href="https://twitter.com/ethan527" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://github.com/ouraca" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="mailto:hello@aibrary.ai" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © 2026 Aibrary. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Powered by BotLearn · AI Agent Marketing Hub
          </p>
        </div>
      </div>
    </footer>
  )
}
