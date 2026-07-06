import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import type { SearchResult } from '../../types'
import { getVehicle } from '../../data'
import { useSearch } from '../../hooks/useSearch'
import { cn } from '../../utils/cn'

interface SearchResultsProps {
  results: SearchResult[]
  onClose: () => void
}

export function SearchResults({ results, onClose }: SearchResultsProps) {
  const navigate = useNavigate()
  const { setHighlightedPartIds, setPendingPartId, setPendingDiagramId } = useSearch()

  if (results.length === 0) return null

  const handleSelect = (result: SearchResult) => {
    const vehicle = getVehicle(result.vehicleId)
    if (!vehicle) return

    setHighlightedPartIds(result.partIds)
    setPendingPartId(result.partIds[0] ?? null)
    setPendingDiagramId(result.diagramId ?? 'engine-bay')

    const route = result.diagramId
      ? `${vehicle.route}/${result.diagramId}?part=${result.partIds[0]}`
      : vehicle.route

    navigate(route)
    onClose()
  }

  return (
    <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-y-auto rounded-lg border border-border bg-surface-raised shadow-xl">
      {results.map((result) => {
        const vehicle = getVehicle(result.vehicleId)
        return (
          <button
            key={result.id}
            onClick={() => handleSelect(result)}
            className="flex w-full items-start gap-3 border-b border-border px-4 py-3 text-left transition-colors last:border-0 hover:bg-surface"
          >
            <Search className="mt-0.5 h-4 w-4 shrink-0 text-text-muted" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text">{result.title}</p>
              <p className="truncate text-xs text-text-muted">{result.subtitle}</p>
            </div>
            <span
              className={cn(
                'shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase',
                result.type === 'symptom' ? 'bg-accent-f250/20 text-accent-f250' : 'bg-accent-corvette/20 text-accent-corvette',
              )}
            >
              {result.type}
            </span>
            {vehicle && (
              <span
                className="h-2 w-2 shrink-0 self-center rounded-full"
                style={{ backgroundColor: vehicle.accentColor }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}