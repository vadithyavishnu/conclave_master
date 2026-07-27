import { motion } from 'framer-motion'
import { Zap, Users, History, Lock, Globe, Database, MonitorSmartphone, Type } from 'lucide-react'

const features = [
  {
    icon: <Users className="w-6 h-6 text-blue-400" />,
    title: "Real-time Collaboration",
    description: "Work together seamlessly with WebSockets and Yjs. See changes as they happen, pixel by pixel."
  },
  {
    icon: <Zap className="w-6 h-6 text-indigo-400" />,
    title: "AI Writing Assistant",
    description: "Generate, rewrite, and summarize content instantly with built-in LLM capabilities."
  },
  {
    icon: <History className="w-6 h-6 text-purple-400" />,
    title: "Version Control",
    description: "Never lose a thought. Travel back in time with infinite, granular version history."
  },
  {
    icon: <Lock className="w-6 h-6 text-green-400" />,
    title: "Secure Authentication",
    description: "Enterprise-grade security with end-to-end encryption for your most sensitive documents."
  },
  {
    icon: <Globe className="w-6 h-6 text-cyan-400" />,
    title: "Lightning Fast Sync",
    description: "Powered by Redis edge caching for sub-millisecond document synchronization globally."
  },
  {
    icon: <Database className="w-6 h-6 text-pink-400" />,
    title: "Offline Support",
    description: "Keep working without internet. Changes sync automatically when you're back online."
  },
  {
    icon: <MonitorSmartphone className="w-6 h-6 text-orange-400" />,
    title: "Team Workspaces",
    description: "Organize your knowledge base into dedicated spaces with granular permissions."
  },
  {
    icon: <Type className="w-6 h-6 text-yellow-400" />,
    title: "Rich Markdown Support",
    description: "Format at the speed of thought with full markdown support and slash commands."
  }
]

export function Features() {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Everything you need to <span className="text-gradient-blue">ship faster</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-zinc-400 max-w-2xl mx-auto text-lg"
          >
            A minimal AI-powered system that transforms complex workflows into clear, effortless structures.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 group hover:bg-white/[0.04] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="mb-4 bg-white/5 inline-flex p-3 rounded-xl border border-white/10 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
