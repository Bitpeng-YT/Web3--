import { ReactNode } from 'react'

interface CardProps {
  title?: string
  children: ReactNode
  className?: string
}

export function Card({ title, children, className }: CardProps) {
  return (
    <div className={`rounded-xl shadow-xl overflow-hidden ${className}`}>
      {title && (
        <div className="bg-yellow-400/20 py-3 px-4">
          <h2 className="text-xl font-semibold text-yellow-400">{title}</h2>
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  )
}

export function CardHeader({ title }: { title: string }) {
  return (
    <div className="bg-yellow-400/20 py-3 px-4">
      <h2 className="text-xl font-semibold text-yellow-400">{title}</h2>
    </div>
  )
}

export function CardContent({ children }: { children: ReactNode }) {
  return <div className="p-6">{children}</div>
}
