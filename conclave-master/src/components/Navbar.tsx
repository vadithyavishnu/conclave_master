import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/20 border-b border-white/10"
    >
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="bg-blue-500/20 p-2 rounded-lg">
          <Sparkles className="w-5 h-5 text-blue-400" />
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">Conclave</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
        <a href="#features" className="hover:text-white transition-colors">Features</a>
        <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        <a href="#docs" className="hover:text-white transition-colors">Documentation</a>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/editor" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
          Sign In
        </Link>
        <Link to="/editor" className="px-4 py-2 text-sm font-medium text-black bg-white rounded-full hover:bg-zinc-200 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          Get Started
        </Link>
      </div>
    </motion.nav>
  )
}
