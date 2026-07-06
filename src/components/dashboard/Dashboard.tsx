import { vehicles } from '../../data'
import { useMaintenanceLog } from '../../hooks/useMaintenanceLog'
import { VehicleCard } from './VehicleCard'

export function Dashboard() {
  const { getLastEntry } = useMaintenanceLog()

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text sm:text-3xl">My Garage Diagnostics</h1>
        <p className="mt-2 text-text-muted">
          Personal reference and diagnostic guide for your fleet. Click a vehicle to explore
          interactive diagrams and part details.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {vehicles.map((vehicle) => {
          const last = getLastEntry(vehicle.id)
          const lastMaintenance = last
            ? `${new Date(last.date).toLocaleDateString()} @ ${last.mileage.toLocaleString()} mi`
            : undefined

          return (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              lastMaintenance={lastMaintenance}
            />
          )
        })}
      </div>

      <div className="mt-8 rounded-xl border border-border bg-surface p-6">
        <h3 className="text-sm font-semibold text-text">Quick Tips</h3>
        <ul className="mt-3 space-y-2 text-sm text-text-muted">
          <li>• Use the search bar to find parts by symptom (e.g. &quot;optispark failure&quot;, &quot;battery drain&quot;)</li>
          <li>• Click hotspots on diagrams to open diagnostic info, specs, and forum links</li>
          <li>• Log maintenance in the Maintenance Log — entries persist in your browser</li>
        </ul>
      </div>
    </div>
  )
}