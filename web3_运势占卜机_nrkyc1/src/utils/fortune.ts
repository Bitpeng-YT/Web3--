export interface FortuneResult {
  level: string
  status: string
  keyword: string
  message: string
}

const levels = ['大吉', '小吉', '中平', '凶', 'Rug Warning']
const statuses = ['Gas 低', '情绪高', 'FOMO 中', '流动性不足']
const keywords = ['HODL', 'FOMO', 'DYOR', 'REKT', 'Alpha']
const messages = [
  '今天的区块链风向标指向你，记得保持冷静。',
  '链上交易量激增，别被 FOMO 牵着鼻子走。',
  '钱包地址闪烁，可能是新项目的预热信号。',
  '请检查你的私钥，别被 rug 误导。',
  '今天的行情像极了牛市，别忘了 HODL！',
]

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

export function generateFortune(input?: string): FortuneResult {
  const level = randomFrom(levels)
  const status = randomFrom(statuses)
  const keyword = randomFrom(keywords)
  const baseMsg = randomFrom(messages)

  const message = input
    ? `${baseMsg} 你输入的 "${input}" 也在今天的链上流动。`
    : baseMsg

  return { level, status, keyword, message }
}
