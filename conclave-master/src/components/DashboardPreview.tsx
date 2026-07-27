import { motion } from 'framer-motion'
import { FileText, MessageSquare, History, Sparkles, Users, Activity, BarChart2, MousePointer2 } from 'lucide-react'
import { useState, useEffect } from 'react'

export function DashboardPreview() {
  const [cursorPos, setCursorPos] = useState({ x: 200, y: 150 })
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorPos({
        x: Math.random() * 300 + 100,
        y: Math.random() * 200 + 100
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative w-full max-w-6xl mx-auto px-6 -mt-10 pb-32 z-20">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass-card rounded-2xl md:rounded-[2rem] border border-white/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden bg-[#0a0a0a]/80"
      >
        {/* Mac-like Window Controls */}
        <div className="h-12 border-b border-white/10 flex items-center px-6 gap-2 bg-white/[0.02]">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="mx-auto text-xs text-zinc-500 font-medium font-mono">product_launch_v2.md</div>
        </div>

        {/* Dashboard Layout */}
        <div className="flex h-[600px]">
          {/* Sidebar */}
          <div className="w-64 border-r border-white/10 bg-black/40 p-4 hidden md:flex flex-col gap-6">
            <div>
              <div className="text-xs font-semibold text-zinc-500 mb-3 uppercase tracking-wider">Workspace</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-300 p-2 rounded-lg bg-white/5 cursor-pointer">
                  <FileText className="w-4 h-4 text-blue-400" />
                  Product Launch
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-500 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                  <FileText className="w-4 h-4" />
                  API Documentation
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-zinc-500 mb-3 uppercase tracking-wider">Tools</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-zinc-400 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  Comments (3)
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-400 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                  <History className="w-4 h-4" />
                  Version History
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-400 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
                  <BarChart2 className="w-4 h-4" />
                  Analytics
                </div>
              </div>
            </div>
            
            <div className="mt-auto">
              <div className="flex items-center gap-2 text-sm text-zinc-400 p-2">
                <Activity className="w-4 h-4 text-green-400" />
                All systems operational
              </div>
            </div>
          </div>

          {/* Main Editor Area */}
          <div className="flex-1 relative bg-[#0d0d0d] p-8 overflow-hidden">
            {/* Animated Live Cursor */}
            <motion.div 
              animate={{ x: cursorPos.x, y: cursorPos.y }}
              transition={{ type: "spring", stiffness: 100, damping: 20 }}
              className="absolute z-50 pointer-events-none flex flex-col items-start"
            >
              <MousePointer2 className="w-5 h-5 text-indigo-500 fill-indigo-500 -rotate-12" />
              <div className="bg-indigo-500 text-white text-[10px] font-bold px-2 py-1 rounded-full rounded-tl-none -mt-1 ml-3 shadow-lg">
                Sarah Chen
              </div>
            </motion.div>

            {/* Simulated Editor Content */}
            <div className="max-w-2xl mx-auto space-y-6">
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-4xl font-bold text-white outline-none"
              >
                Project Conclave: Phase 2
              </motion.h1>
              
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "100%" }}
                transition={{ delay: 1, duration: 1 }}
                className="h-px bg-white/10"
              />

              <div className="space-y-4 text-zinc-300 leading-relaxed">
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                  The next generation of our collaborative engine will focus on extreme performance and deep AI integration. We are migrating from standard WebSockets to a globally distributed Redis edge network.
                </motion.p>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }}>
                  <span className="bg-blue-500/20 text-blue-300 rounded px-1 animate-pulse border border-blue-500/30">
                    // AI Assistant generating text...
                  </span>
                </motion.p>
              </div>
            </div>

            {/* Shared Users Avatars - Top Right */}
            <div className="absolute top-6 right-6 flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-[#0d0d0d] flex items-center justify-center text-xs font-bold text-white shadow-lg">S</div>
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-500 border-2 border-[#0d0d0d] flex items-center justify-center text-xs font-bold text-white shadow-lg">J</div>
              <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-[#0d0d0d] flex items-center justify-center text-xs text-zinc-400 shadow-lg">
                <Users className="w-3 h-3" />
              </div>
            </div>
          </div>

          {/* AI Assistant Panel */}
          <div className="w-72 border-l border-white/10 bg-black/40 p-4 hidden lg:flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                AI Assistant
              </div>
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="bg-white/5 rounded-xl p-3 border border-white/10 text-sm">
                <div className="text-zinc-500 text-xs mb-1">Suggestion</div>
                <div className="text-zinc-300">Consider breaking the second paragraph into bullet points for better readability.</div>
                <div className="mt-3 flex gap-2">
                  <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-md text-xs transition-colors">Apply</button>
                  <button className="px-3 py-1 text-zinc-500 hover:text-zinc-300 rounded-md text-xs transition-colors">Dismiss</button>
                </div>
              </div>
            </div>

            <div className="mt-4 relative">
              <input 
                type="text" 
                placeholder="Ask AI to write, rewrite..."
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-colors"
                readOnly
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
