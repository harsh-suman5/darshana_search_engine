
import { ExternalLink, Globe } from 'lucide-react'

export default function SourceCard({ source, index }) {
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border border-white/10 bg-[#1b1e2c] p-5 hover:border-[#d2ff39]/50 hover:-translate-y-1 transition"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[#d2ff39]">
          <Globe size={18} />
          <span className="text-sm font-semibold">
            {source.name}
          </span>
        </div>

        <ExternalLink size={17} className="text-gray-500" />
      </div>

      <h3 className="font-bold text-white mb-2">
        {source.title}
      </h3>

      <p className="text-sm text-gray-400 leading-6">
        {source.description}
      </p>

      <div className="mt-4 text-xs text-gray-500">
        Source {index + 1}
      </div>
    </a>
  )
}
