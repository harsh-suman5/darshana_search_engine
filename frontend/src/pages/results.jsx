
import { ArrowLeft, Search, Sparkles, ArrowUpRight } from 'lucide-react'
import Navbar from '../components/navbar'
import SearchBar from '../components/searchbar'
import ResultCard from '../components/resultcard'
import SourceCard from '../components/sourcecard'

export default function Results({
  query,
  setQuery,
  result,
  onSearch,
  onHome,
  loading
}) {
  const relatedQuestions = [
    `How does ${query} work?`,
    `What are the applications of ${query}?`,
    `What is the future of ${query}?`
  ]

  const searchRelated = (question) => {
    setQuery(question)
    onSearch(question)
  }

  return (
    <div className="min-h-screen bg-[#10121c] text-white">
      <Navbar onHome={onHome} />

      <main className="max-w-5xl mx-auto px-5 md:px-8 py-10">

        <button
          onClick={onHome}
          className="flex items-center gap-2 text-gray-400 hover:text-[#d2ff39] mb-8 text-sm"
        >
          <ArrowLeft size={17} />
          Back to Home
        </button>

        <div className="mb-10">
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={() => onSearch()}
            loading={loading}
          />
        </div>

        {loading ? (
          <div className="text-center py-24">
            <div className="w-12 h-12 border-4 border-[#d2ff39] border-t-transparent rounded-full animate-spin mx-auto mb-6" />

            <h2 className="text-xl font-bold">
              Exploring your question...
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              Preparing your demo results.
            </p>
          </div>
        ) : result ? (
          <>
            <div className="mb-7">
              <div className="flex items-center gap-2 text-[#d2ff39] text-sm mb-3">
                <Sparkles size={17} />
                SEARCH RESULTS
              </div>

              <h1 className="text-2xl md:text-4xl font-black break-words">
                {query}
              </h1>

              <p className="text-gray-500 text-sm mt-3">
                Demo results for your search
              </p>
            </div>

            <ResultCard result={result} />

            {/* Related Questions */}
            <section className="mt-10">
              <h2 className="text-xl md:text-2xl font-bold mb-5">
                Related Questions
              </h2>

              <div className="grid gap-3">
                {relatedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => searchRelated(question)}
                    className="flex items-center justify-between gap-4 text-left p-4 rounded-2xl border border-white/10 bg-[#1b1e2c] hover:border-[#d2ff39] hover:bg-[#222638] transition group"
                  >
                    <span className="text-sm md:text-base text-gray-300 group-hover:text-white">
                      {question}
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-gray-500 group-hover:text-[#d2ff39] shrink-0"
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* Sources */}
            <section id="sources" className="mt-10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl md:text-2xl font-bold">
                  Explore Sources
                </h2>

                <span className="text-xs text-[#d2ff39]">
                  {result.sources.length} REFERENCES
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {result.sources.map((source, index) => (
                  <SourceCard
                    key={index}
                    source={source}
                    index={index}
                  />
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-5">
                Demo references are provided for exploration.
                Always verify information with the original publisher.
              </p>
            </section>

            <button
              onClick={onHome}
              className="mt-10 flex items-center gap-2 text-sm text-[#d2ff39] hover:underline"
            >
              <Search size={16} />
              Start a new search
            </button>
          </>
        ) : null}
      </main>

      <footer className="border-t border-white/10 mt-20 py-7 text-center text-xs text-gray-500">
        © 2026 Darshana Search Engine
      </footer>
    </div>
  )
}
