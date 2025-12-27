import { useState } from 'react'
import { FortuneForm } from './components/FortuneForm'
import { FortuneCard } from './components/FortuneCard'
import { generateFortune } from './utils/fortune'
import { Zap } from 'lucide-react'

function App() {
  const [input, setInput] = useState<string>('')
  const [result, setResult] = useState<ReturnType<typeof generateFortune> | null>(null)

  const handleSubmit = () => {
    const res = generateFortune(input.trim() || undefined)
    setResult(res)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-8 flex items-center gap-2">
        <Zap size={48} className="text-yellow-400" />
        🔮 Web3 今日运势占卜
      </h1>

      <FortuneForm
        value={input}
        onChange={setInput}
        onSubmit={handleSubmit}
      />

      {result && <FortuneCard result={result} />}
    </div>
  )
}

export default App
