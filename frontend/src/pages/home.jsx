
import { Sparkles, ShieldCheck, Globe2 } from 'lucide-react'
import Navbar from '../components/navbar'
import SearchBar from '../components/searchbar'

const suggestions = [
  'What is Artificial Intelligence?',
  'How does climate change affect us?',
  'Future of technology',
  'AI in education'
]

export default function Home({
  query,
  setQuery,
  onSearch,
  loading
}) {
  const chooseSuggestion = (text) => {
    setQuery(text)
    onSearch(text)
  }

  return (
    <div className="min-h-screen bg-[#10121c] text-white">
      <Navbar onHome={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

      <main className="max-w-7xl mx-auto px-5 md:px-8">
        <section className="min-h-[78vh] flex flex-col justify-center items-center text-center py-20">

          <div className="inline-flex items-center gap-2 border border-[#d2ff39]/20 bg-[#d2ff39]/10 rounded-full px-4 py-2 mb-8">
            <Sparkles size={15} className="text-[#d2ff39]" />
            <span className="text-xs font-bold tracking-widest text-[#d2ff39]">
              AI-POWERED KNOWLEDGE DISCOVERY
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight max-w-4xl">
            Search less.
            <br />
            <span className="text-[#d2ff39]">Understand more.</span>
          </h1>

          <p className="max-w-2xl text-gray-400 mt-7 mb-10 leading-7 text-sm md:text-lg">
            Explore ideas, discover useful information and understand
            complex topics with Darshana — your smarter way to search.
          </p>

          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={() => onSearch()}
            loading={loading}
          />

          <div className="mt-8 max-w-3xl">
            <p className="text-xs text-gray-500 font-semibold mb-4 tracking-widest">
              TRY ASKING
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {suggestions.map((item) => (
                <button
                  key={item}
                  onClick={() => chooseSuggestion(item)}
                  disabled={loading}
                  className="text-xs md:text-sm px-4 py-3 rounded-full border border-white/10 bg-white/5 text-gray-300 hover:text-[#d2ff39] hover:border-[#d2ff39]/50 transition disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="grid md:grid-cols-3 gap-5 pb-24">
          <div className="feature-card">
            <div className="feature-icon">
              <Sparkles size={22} />
            </div>
            <h3 className="font-bold text-lg mt-5 mb-2">
              Smarter Discovery
            </h3>
            <p className="text-gray-400 text-sm leading-6">
              Explore topics through a simple, intuitive search experience.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ShieldCheck size={22} />
            </div>
            <h3 className="font-bold text-lg mt-5 mb-2">
              Source Awareness
            </h3>
            <p className="text-gray-400 text-sm leading-6">
              Find references that help you explore and verify information.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Globe2 size={22} />
            </div>
            <h3 className="font-bold text-lg mt-5 mb-2">
              Knowledge for Everyone
            </h3>
            <p className="text-gray-400 text-sm leading-6">
              Make discovering and understanding information easier.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-7 text-center text-xs text-gray-500">
        © 2026 Darshana Search Engine. Built for curious minds.
      </footer>
    </div>
  )
}
