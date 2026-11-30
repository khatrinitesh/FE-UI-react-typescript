import type { ReactNode } from 'react'

type DemoCardProps = {
  title: string
  description: string
  children: ReactNode
}

function DemoCard({ title, description, children }: DemoCardProps) {
  return (
    <article className="demo-card">
      <header className="mb-5">
        <h2 className="text-font20 font-semibold tracking-tight text-slate-900">
          {title}
        </h2>
        <p className="mt-1 text-font14 leading-relaxed text-slate-500">
          {description}
        </p>
      </header>
      <div className="demo-preview">{children}</div>
    </article>
  )
}

export default DemoCard
