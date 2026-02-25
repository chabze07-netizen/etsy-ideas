'use client'

import { useState } from 'react'

const CATEGORIES = [
  { id: 'printable', name: '📄 Printables', niches: ['Planner', 'Coloring', 'Journal', 'Wall Art', 'Labels'] },
  { id: 'svg', name: '🎨 SVG Files', niches: ['T-Shirt', 'Mug', 'Sticker', 'Tumbler', 'Sign'] },
  { id: 'jewelry', name: '💎 Jewelry', niches: ['Necklace', 'Bracelet', 'Ring', 'Earrings', 'Anklet'] },
  { id: 'candles', name: '🕯️ Candles', niches: ['Soy Wax', 'Reed Diffuser', 'Votives', 'Melts', 'Scented'] },
  { id: 'soap', name: '🧼 Soap', niches: ['Cold Process', 'Melt & Pour', 'Shampoo Bar', 'Bathing Salt', 'Body Wash'] },
  { id: 'wood', name: '🪵 Wood', niches: ['Coasters', 'Cutting Board', 'Sign', 'Box', 'Shelf'] },
  { id: 'print', name: '🖼️ Art Prints', niches: ['Poster', 'Canvas', 'Metal Print', 'Wood Print', 'NFT Print'] },
  { id: 'digital', name: '💾 Digital', niches: ['Notion Template', 'Canva Template', 'Etsy Shop Kit', 'Social Media Kit', 'Resume'] },
]

const TRENDING = {
  printable: [
    "Aesthetic Daily Planner",
    "Habit Tracker Printable",
    "Bullet Journal Starter Kit",
    "Adult Coloring Pages Bundle",
    "Budget Tracker",
    "Self-Care Planner",
    "Meal Prep Printable",
    "Goal Setting Workbook",
  ],
  svg: [
    "Funny Cat SVG Bundle",
    "Vintage Floral Design",
    "Farmhouse Wall Art",
    "Sports Team SVG",
    "Mandalas Collection",
    "Baby Shower SVG Pack",
    "Husband Wife Match",
    "Pet Portrait SVG",
  ],
  jewelry: [
    "Birthstone Necklace",
    "Custom Name Bracelet",
    "Initial Earrings",
    "Layered Chain Set",
    "Gemstone Ring Stack",
    "Personalized Anklet",
    "Couple Matching Set",
    "Minimalist Studs",
  ],
  candles: [
    "Lavender Soy Candle",
    "Coffee Bean Candle",
    "Coconut Wax Melts",
    "Reed Diffuser Set",
    "Custom Scent Candle",
    "Crystal Infused Candle",
    "Seasonal Candle Set",
    "Luxury Votives",
  ],
}

export default function Home() {
  const [category, setCategory] = useState(CATEGORIES[0])
  const [niche, setNiche] = useState(CATEGORIES[0].niches[0])
  const [ideas, setIdeas] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState("$5-$15")
  const [generated, setGenerated] = useState(false)

  const generate = () => {
    const trending = TRENDING[category.id as keyof typeof TRENDING] || TRENDING.printable
    const newIdeas = trending.map(item => {
      const price = priceRange
      const keywords = `${item.toLowerCase()}, ${niche.toLowerCase()}, etsy, digital download, instant download`
      return `${item} - ${price} - Keywords: ${keywords}`
    })
    setIdeas(newIdeas)
    setGenerated(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-amber-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
          EtsyForge
        </h1>
        <p className="text-slate-400 mt-2">Etsy Product Idea Generator</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">🏷️ Category</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => { setCategory(c); setNiche(c.niches[0]) }}
                className={`p-3 rounded-xl font-medium transition-all ${
                  category.id === c.id ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">🎯 Niche</label>
          <div className="flex flex-wrap gap-2">
            {category.niches.map((n) => (
              <button
                key={n}
                onClick={() => setNiche(n)}
                className={`px-4 py-2 rounded-lg ${
                  niche === n ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-300'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">💰 Suggested Price Range</label>
          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="w-full p-3 bg-slate-700 rounded-lg text-white"
          >
            <option>$2-$5 (Low price - high volume)</option>
            <option>$5-$15 (Mid price - good margin)</option>
            <option>$15-$30 (Premium - better margin)</option>
            <option>$30-$50 (High ticket - best margin)</option>
          </select>
        </div>

        <button
          onClick={generate}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl font-bold text-xl text-white"
        >
          ✨ Generate Product Ideas
        </button>

        {generated && (
          <div className="mt-6 bg-slate-800 rounded-2xl p-6">
            <h3 className="text-white font-bold mb-4">✅ {category.name} Ideas</h3>
            <div className="space-y-3">
              {ideas.map((idea, i) => (
                <div key={i} className="bg-slate-700 p-4 rounded-xl">
                  <p className="text-white font-medium">{idea.split(' - ')[0]}</p>
                  <p className="text-amber-400 text-sm">{idea.split(' - ')[1]}</p>
                  <p className="text-slate-400 text-xs mt-1">{idea.split(' - ')[2]}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="text-white font-bold mb-2">💡 Etsy Tips</h4>
          <ul className="text-slate-400 text-sm space-y-1">
            <li>• Use all 13 tags</li>
            <li>• Take quality photos</li>
            <li>• Offer digital for passive income</li>
            <li>• Bundle items for higher sales</li>
            <li>• Use SEO in titles</li>
          </ul>
        </div>
      </main>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖</p>
      </footer>
    </div>
  )
}
