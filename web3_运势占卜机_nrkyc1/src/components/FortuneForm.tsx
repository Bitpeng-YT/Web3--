import { ChangeEvent, KeyboardEvent } from 'react'
import { ArrowRight } from 'lucide-react'

interface Props {
  value: string
  onChange: (val: string) => void
  onSubmit: () => void
}

export function FortuneForm({ value, onChange, onSubmit }: Props) {
  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSubmit()
  }

  return (
    <div className="w-full max-w-md flex flex-col gap-4">
      <input
        type="text"
        placeholder="输入你的钱包地址 / 推特名 / 任意字符（可不填）"
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        onKeyDown={handleKey}
        className="px-4 py-3 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />

      <button
        onClick={onSubmit}
        className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-yellow-400 text-gray-900 font-semibold hover:bg-yellow-500 transition-colors"
      >
        开始占卜
        <ArrowRight size={20} />
      </button>
    </div>
  )
}
