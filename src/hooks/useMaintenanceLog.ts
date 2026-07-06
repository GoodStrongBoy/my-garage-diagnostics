import { useCallback, useEffect, useState } from 'react'
import type { MaintenanceEntry } from '../types'

const STORAGE_KEY = 'my-garage-maintenance-log'

function loadEntries(): MaintenanceEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as MaintenanceEntry[]
  } catch {
    return []
  }
}

function saveEntries(entries: MaintenanceEntry[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
}

export function useMaintenanceLog() {
  const [entries, setEntries] = useState<MaintenanceEntry[]>(loadEntries)

  useEffect(() => {
    saveEntries(entries)
  }, [entries])

  const addEntry = useCallback(
    (entry: Omit<MaintenanceEntry, 'id'>) => {
      const newEntry: MaintenanceEntry = {
        ...entry,
        id: crypto.randomUUID(),
      }
      setEntries((prev) => [newEntry, ...prev])
      return newEntry
    },
    [],
  )

  const deleteEntry = useCallback((id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const getLastEntry = useCallback(
    (vehicleId?: string) => {
      const filtered = vehicleId
        ? entries.filter((e) => e.vehicleId === vehicleId)
        : entries
      return filtered[0]
    },
    [entries],
  )

  return { entries, addEntry, deleteEntry, getLastEntry }
}