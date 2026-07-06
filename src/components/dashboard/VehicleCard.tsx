import { Link } from 'react-router-dom'
import { ArrowRight, Gauge } from 'lucide-react'
import type { Vehicle } from '../../types'
import { diagramsByVehicle } from '../../data'

interface VehicleCardProps {
  vehicle: Vehicle
  lastMaintenance?: string
}

export function VehicleCard({ vehicle, lastMaintenance }: VehicleCardProps) {
  const diagramCount = diagramsByVehicle[vehicle.id]?.filter((d) => d.available).length ?? 0
  const totalDiagrams = diagramsByVehicle[vehicle.id]?.length ?? 0

  return (
    <div className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-opacity-80">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            {vehicle.year} {vehicle.make}
          </p>
          <h2 className="mt-1 text-xl font-bold text-text">{vehicle.model}</h2>
        </div>
        <div
          className="flex h-10 w-10 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${vehicle.accentColor}20` }}
        >
          <Gauge className="h-5 w-5" style={{ color: vehicle.accentColor }} />
        </div>
      </div>

      <div className="mb-6 space-y-2 text-sm text-text-muted">
        <p>
          <span className="font-mono text-xs text-text-muted">ENG</span>{' '}
          {vehicle.engine}
        </p>
        <p>
          <span className="font-mono text-xs text-text-muted">TRANS</span>{' '}
          {vehicle.transmission}
        </p>
        <p>
          <span className="font-mono text-xs text-text-muted">DIAGRAMS</span>{' '}
          {diagramCount} / {totalDiagrams} available
        </p>
        {lastMaintenance && (
          <p>
            <span className="font-mono text-xs text-text-muted">LAST SVC</span>{' '}
            {lastMaintenance}
          </p>
        )}
      </div>

      <Link
        to={vehicle.route}
        className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        style={{ backgroundColor: vehicle.accentColor }}
      >
        Explore
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  )
}