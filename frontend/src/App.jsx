
import { useState } from 'react'
import Home from './pages/home'
import Results from './pages/results'
import { getMockResults } from './data/mockresults'

export default function App() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)
  const [page, setPage] = useState('home')
  const [loading, setLoading] = useState(false)

  const handleSearch = (suggestedQuery) => {
    const searchText = (suggestedQuery ?? query).trim()

    if (!searchText || loading) return

    setQuery(searchText)
    setPage('results')
    setLoading(true)
    setResult(null)

    // Temporary demo delay. Backend will replace this later.
    setTimeout(() => {
      setResult(getMockResults(searchText))
      setLoading(false)
    }, 900)
  }

  const goHome = () => {
    setPage('home')
    setResult(null)
    setLoading(false)
  }

  if (page === 'results') {
    return (
      <Results
        query={query}
        setQuery={setQuery}
        result={result}
        onSearch={handleSearch}
        onHome={goHome}
        loading={loading}
      />
    )
  }

  return (
    <Home
      query={query}
      setQuery={setQuery}
      onSearch={handleSearch}
      loading={loading}
    />
  )
}
