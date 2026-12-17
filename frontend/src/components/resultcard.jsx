
import { useState } from 'react'
import {
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown
} from 'lucide-react'

export default function ResultCard({ result }) {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState(null)

  const copyAnswer = async () => {
    const text = `${result.title}\n\n${result.answer}\n\nKey Takeaways:\n${result.points
      .map((point) => `• ${point}`)
      .join('\n')}`

    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      alert('Unable to copy. Please try again.')
    }
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-[#1b1e2c] p-6 md:p-8">

      <div className="flex flex-wrap items-center gap-2 text-[#d2ff39] mb-5">
        <Sparkles size={20} />

        <span className="text-sm font-bold tracking-wide">
          DARSHANA AI OVERVIEW
        </span>

        <span className="ml-auto text-xs text-gray-500">
          DEMO CONTENT
        </span>
      </div>

      <h2 className="text-2xl md:text-3xl font-bold mb-5">
        {result.title}
      </h2>

      <p className="text-gray-300 leading-8 text-base">
        {result.answer}
      </p>

      <div className="mt-8">
        <h3 className="font-bold text-lg mb-4">
          Key Takeaways
        </h3>

        <div className="space-y-4">
          {result.points.map((point, index) => (
            <div key={index} className="flex gap-3 items-start">
              <CheckCircle2
                size={19}
                className="text-[#d2ff39] mt-1 shrink-0"
              />

              <p className="text-gray-300 leading-7">
                {point}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Copy and feedback buttons */}
      <div className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-white/10">

        <button
          onClick={copyAnswer}
          className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:border-[#d2ff39] hover:text-[#d2ff39] transition"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? 'Copied!' : 'Copy Answer'}
        </button>

        <span className="text-xs text-gray-500">
          Was this answer helpful?
        </span>

        <button
          onClick={() => setFeedback('helpful')}
          aria-label="Helpful"
          aria-pressed={feedback === 'helpful'}
          className={`p-2.5 rounded-xl border transition ${
            feedback === 'helpful'
              ? 'border-[#d2ff39] text-[#d2ff39] bg-[#d2ff39]/10'
              : 'border-white/10 text-gray-400 hover:text-[#d2ff39]'
          }`}
        >
          <ThumbsUp size={17} />
        </button>

        <button
          onClick={() => setFeedback('not-helpful')}
          aria-label="Not helpful"
          aria-pressed={feedback === 'not-helpful'}
          className={`p-2.5 rounded-xl border transition ${
            feedback === 'not-helpful'
              ? 'border-red-400 text-red-400 bg-red-400/10'
              : 'border-white/10 text-gray-400 hover:text-red-400'
          }`}
        >
          <ThumbsDown size={17} />
        </button>

        {feedback && (
          <span className="text-xs text-[#d2ff39]">
            Thanks for your feedback!
          </span>
        )}
      </div>
    </div>
  )
}
