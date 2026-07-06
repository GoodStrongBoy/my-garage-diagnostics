import { Trash2 } from 'lucide-react'
import type { MaintenanceEntry, Vehicle } from '../../types'
import { getVehicle } from '../../data'

interface LogEntryCardProps {
  entry: MaintenanceEntry
  onDelete: (id: string) => void
}

export function LogEntryCard({ entry, onDelete }: LogEntryCardProps) {
  const vehicle = getVehicle(entry.vehicleId) as Vehicle | undefined

  return (
    <div className="rounded-xl border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: vehicle?.accentColor ?? '#94a3b8' }}
            />
            <span className="text-sm font-semibold text-text">
              {vehicle?.name ?? entry.vehicleId}
            </span>
          </div>
          <p className="mt-1 font-mono text-xs text-text-muted">
            {new Date(entry.date).toLocaleDateString()} · {entry.mileage.toLocaleString()} mi
          </p>
        </div>
        <button
          onClick={() => onDelete(entry.id)}
          className="rounded p-1.5 text-text-muted hover:bg-surface-raised hover:text-red-400"
          aria-label="Delete entry"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-3 text-sm text-text-muted whitespace-pre-wrap">{entry.notes}</p>
      {entry.photoPlaceholder && (
        <div className="mt-3 flex h-20 items-center justify-center rounded-lg border border-dashed border-border bg-surface-raised text-xs text-text-muted">
          Photo: {entry.photoPlaceholder}
        </div>
      )}
    </div>
  )
}