import { FortuneResult } from '../utils/fortune'
import { Card, CardHeader, CardContent } from './Card'

export function FortuneCard({ result }: { result: FortuneResult }) {
  return (
    <Card className="mt-8 max-w-md w-full bg-gray-800/90 backdrop-blur-sm border-2 border-yellow-400/20">
      <CardHeader title="今日运势" />
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <h3 className="text-lg font-medium">运势等级</h3>
            <p className="text-2xl font-bold">{result.level}</p>
          </div>
          <div>
            <h3 className="text-lg font-medium">链上状态</h3>
            <p className="text-2xl font-bold">{result.status}</p>
          </div>
          <div>
            <h3 className="text-lg font-medium">今日关键词</h3>
            <p className="text-2xl font-bold">{result.keyword}</p>
          </div>
        </div>

        <p className="mt-6 text-center text-lg italic">{result.message}</p>
      </CardContent>
    </Card>
  )
}
