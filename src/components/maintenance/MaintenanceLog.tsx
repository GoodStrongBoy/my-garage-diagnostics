import { useState } from 'react'
import { useMaintenanceLog } from '../../hooks/useMaintenanceLog'
import { vehicles } from '../../data'
import { LogEntryForm } from './LogEntryForm'
import { LogEntryCard } from './LogEntryCard'

export function MaintenanceLog() {
  const { entries, addEntry, deleteEntry } = useMaintenanceLog()
  const [filter, setFilter] = useState<string>('all')

  const filtered =
    filter === 'all' ? entries : entries.filter((e) => e.vehicleId === filter)

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text">Maintenance Log</h1>
        <p className="mt-1 text-sm text-text-muted">
          Track service history for your vehicles. Entries are saved locally in your browser.
        </p>
      </div>

      <LogEntryForm onSubmit={addEntry} />

      <div className="mt-8">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-text-muted">Filter:</span>
          <button
            onClick={() => setFilter('all')}
            className={`rounded-lg px-3 py-1 text-xs font-medium ${
              filter === 'all' ? 'bg-surface-raised text-text' : 'text-text-muted hover:text-text'
            }`}
          >
            All ({entries.length})
          </button>
          {vehicles.map((v) => {
            const count = entries.filter((e) => e.vehicleId === v.id).length
            return (
              <button
                key={v.id}
                onClick={() => setFilter(v.id)}
                className={`rounded-lg px-3 py-1 text-xs font-medium ${
                  filter === v.id ? 'bg-surface-raised text-text' : 'text-text-muted hover:text-text'
                }`}
              >
                {v.model} ({count})
              </button>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border py-12 text-center text-sm text-text-muted">
            No maintenance entries yet. Add your first entry above.
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((entry) => (
              <LogEntryCard key={entry.id} entry={entry} onDelete={deleteEntry} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}