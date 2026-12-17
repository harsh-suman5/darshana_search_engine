
import { Search, ArrowUp } from 'lucide-react'

export default function SearchBar({
  query,
  setQuery,
  onSearch,
  loading = false
}) {
  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch()
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 p-2 pl-5 rounded-2xl border border-white/15 bg-[#202333] focus-within:border-[#d2ff39]/70 transition">
        <Search className="text-[#d2ff39] shrink-0" size={22} />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything you want to understand..."
          className="w-full bg-transparent outline-none text-white placeholder:text-gray-500 py-3 text-sm md:text-base min-w-0"
        />

        <button
          type="submit"
          disabled={loading || !query.trim()}
          className="shrink-0 w-12 h-12 rounded-xl bg-[#d2ff39] text-[#10121c] flex items-center justify-center hover:scale-105 transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="w-5 h-5 border-2 border-[#10121c] border-t-transparent rounded-full animate-spin" />
          ) : (
            <ArrowUp size={23} strokeWidth={2.8} />
          )}
        </button>
      </div>
    </form>
  )
}
