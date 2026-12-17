
import { Sparkles, Menu } from 'lucide-react'

export default function Navbar({ onHome }) {
  return (
    <nav className="w-full border-b border-white/10 bg-[#10121c]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
        <button
          onClick={onHome}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 rounded-xl bg-[#d2ff39] text-[#10121c] flex items-center justify-center">
            <Sparkles size={23} />
          </div>

          <span className="text-2xl font-black tracking-tight">
            DARSHANA<span className="text-[#d2ff39]">.</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <button onClick={onHome} className="hover:text-[#d2ff39]">
            Home
          </button>
          <a href="#about" className="hover:text-[#d2ff39]">
            About
          </a>
          <a href="#sources" className="hover:text-[#d2ff39]">
            Sources
          </a>
        </div>

        <button className="md:hidden text-white">
          <Menu size={25} />
        </button>

        <div className="hidden md:block">
          <span className="text-xs border border-[#d2ff39]/30 text-[#d2ff39] px-4 py-2 rounded-full">
            AI SEARCH EXPERIENCE
          </span>
        </div>
      </div>
    </nav>
  )
}
