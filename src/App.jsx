export default function App() {
  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="max-w-4xl text-center">
        <h1 className="text-6xl font-black mb-6 bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
          ViralHooks AI
        </h1>

        <p className="text-xl text-white/70 mb-10">
          Generator de hook-uri virale pentru TikTok, Reels și Shorts.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-3">🚀 Trafic</h2>
            <p className="text-white/70">TikTok + SEO + Pinterest.</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-3">💸 Monetizare</h2>
            <p className="text-white/70">AdSense + afiliere + premium.</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-3">⚡ AI</h2>
            <p className="text-white/70">Conținut viral generat instant.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
