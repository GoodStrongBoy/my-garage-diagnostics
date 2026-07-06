import { useState } from 'react'
import { Camera, Plus } from 'lucide-react'
import { vehicles } from '../../data'
import type { MaintenanceEntry } from '../../types'

interface LogEntryFormProps {
  onSubmit: (entry: Omit<MaintenanceEntry, 'id'>) => void
}

export function LogEntryForm({ onSubmit }: LogEntryFormProps) {
  const [vehicleId, setVehicleId] = useState(vehicles[0]?.id ?? '')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [mileage, setMileage] = useState('')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!vehicleId || !date || !mileage || !notes.trim()) return

    onSubmit({
      vehicleId,
      date,
      mileage: parseInt(mileage, 10),
      notes: notes.trim(),
      photoPlaceholder: undefined,
    })

    setMileage('')
    setNotes('')
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-surface p-5">
      <h3 className="mb-4 text-sm font-semibold text-text">Add Entry</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-text-muted">Vehicle</label>
          <select
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm text-text focus:border-accent-corvette focus:outline-none"
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-text-muted">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm text-text focus:border-accent-corvette focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-text-muted">Mileage</label>
          <input
            type="number"
            value={mileage}
            onChange={(e) => setMileage(e.target.value)}
            placeholder="e.g. 85420"
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm text-text focus:border-accent-corvette focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-medium text-text-muted">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Oil change, Optispark replacement, brake service…"
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm text-text focus:border-accent-corvette focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <div className="flex h-24 items-center justify-center gap-2 rounded-lg border border-dashed border-border bg-surface-raised text-sm text-text-muted">
            <Camera className="h-5 w-5" />
            Photo upload coming soon
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent-corvette px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
      >
        <Plus className="h-4 w-4" />
        Add Entry
      </button>
    </form>
  )
}