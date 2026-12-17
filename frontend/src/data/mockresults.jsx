
export const getMockResults = (query) => {
  const q = query.toLowerCase()

  if (q.includes("artificial intelligence") || q.includes("ai")) {
    return {
      title: "Artificial Intelligence",
      answer:
        "Artificial Intelligence (AI) is a branch of computer science that enables machines to perform tasks that normally require human intelligence. These tasks include learning, reasoning, problem-solving and understanding language.",
      points: [
        "AI systems learn patterns from data.",
        "Machine learning is one of the major areas of AI.",
        "AI is used in healthcare, education, business and research.",
        "Responsible AI development requires transparency and human oversight."
      ],
      sources: [
        {
          name: "IBM",
          title: "What is Artificial Intelligence?",
          description: "An introduction to AI, its capabilities and applications.",
          url: "https://www.ibm.com/think/topics/artificial-intelligence"
        },
        {
          name: "Google Cloud",
          title: "What is Artificial Intelligence?",
          description: "An overview of AI concepts and practical uses.",
          url: "https://cloud.google.com/learn/what-is-artificial-intelligence"
        }
      ]
    }
  }

  if (q.includes("climate")) {
    return {
      title: "Climate Change",
      answer:
        "Climate change refers to long-term shifts in temperatures and weather patterns. Human activities, especially greenhouse gas emissions, are the main driver of current global warming.",
      points: [
        "Burning fossil fuels releases greenhouse gases.",
        "Rising temperatures affect ecosystems and communities.",
        "Renewable energy can help reduce emissions.",
        "Adaptation and mitigation are both important responses."
      ],
      sources: [
        {
          name: "NASA",
          title: "The Causes of Climate Change",
          description: "Scientific information about climate change and its causes.",
          url: "https://science.nasa.gov/climate-change/causes/"
        },
        {
          name: "UN",
          title: "What Is Climate Change?",
          description: "An overview of climate change and global action.",
          url: "https://www.un.org/en/climatechange/what-is-climate-change"
        }
      ]
    }
  }

  return {
    title: query,
    answer:
      `Here is a starting overview of "${query}". This demo presents a structured sample answer. When the backend is connected, Darshana will retrieve relevant information and generate a more contextual response using live search and AI services.`,
    points: [
      `Understand the basic concepts related to ${query}.`,
      "Explore reliable sources to learn more.",
      "Compare information from multiple references.",
      "Verify important facts before using them."
    ],
    sources: [
      {
        name: "Wikipedia",
        title: `Explore ${query}`,
        description: "A starting point for general background information.",
        url: `https://en.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(query)}`
      },
      {
        name: "Google Search",
        title: `Search for ${query}`,
        description: "Explore more information from websites across the web.",
        url: `https://www.google.com/search?q=${encodeURIComponent(query)}`
      }
    ]
  }
}
