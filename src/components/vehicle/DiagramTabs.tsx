import { NavLink, useParams } from 'react-router-dom'
import type { Diagram } from '../../types'
import { cn } from '../../utils/cn'

interface DiagramTabsProps {
  diagrams: Diagram[]
  baseRoute: string
  accentColor: string
}

export function DiagramTabs({ diagrams, baseRoute, accentColor }: DiagramTabsProps) {
  const { diagramId } = useParams()

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {diagrams.map((diagram) => {
        const isActive = diagramId === diagram.id || (!diagramId && diagram.id === diagrams[0]?.id)
        const to = diagram.available ? `${baseRoute}/${diagram.id}` : `${baseRoute}/${diagram.id}`

        return (
          <NavLink
            key={diagram.id}
            to={to}
            className={cn(
              'rounded-lg border px-4 py-2 text-sm font-medium transition-colors',
              isActive
                ? 'border-transparent text-white'
                : 'border-border bg-surface text-text-muted hover:text-text',
              !diagram.available && 'opacity-60',
            )}
            style={isActive ? { backgroundColor: accentColor } : undefined}
          >
            {diagram.name}
            {!diagram.available && (
              <span className="ml-1.5 text-[10px] opacity-70">(soon)</span>
            )}
          </NavLink>
        )
      })}
    </div>
  )
}