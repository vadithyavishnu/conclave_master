import { Editor } from '../components/Editor'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowLeft } from 'lucide-react'

export function EditorPage() {
  return (
    <div className="min-h-screen bg-background relative text-foreground flex flex-col">
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Minimal Navbar for Editor */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/20 border-b border-white/10">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Home</span>
          </Link>
          <div className="h-4 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <div className="bg-blue-500/20 p-1.5 rounded-md">
              <Sparkles className="w-4 h-4 text-blue-400" />
            </div>
            <span className="text-white font-medium text-sm">Conclave Workspace</span>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-12 pb-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="mb-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-2">Untitled Document</h1>
            <p className="text-sm text-zinc-400">Share the URL with your team to collaborate in real-time.</p>
          </div>
          <Editor />
        </div>
      </main>
    </div>
  )
}
