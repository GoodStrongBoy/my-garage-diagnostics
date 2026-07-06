import { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import type { Vehicle } from '../../types'
import { diagramsByVehicle, getPart, partsByVehicle } from '../../data'
import { useSearch } from '../../hooks/useSearch'
import { DiagramTabs } from './DiagramTabs'
import { InteractiveDiagram } from '../explorer/InteractiveDiagram'
import { PartDetailPanel } from '../explorer/PartDetailPanel'
import { Construction } from 'lucide-react'

interface VehiclePageProps {
  vehicle: Vehicle
}

export function VehiclePage({ vehicle }: VehiclePageProps) {
  const { diagramId } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const {
    highlightedPartIds,
    setHighlightedPartIds,
    pendingPartId,
    setPendingPartId,
    pendingDiagramId,
    setPendingDiagramId,
  } = useSearch()

  const diagrams = diagramsByVehicle[vehicle.id] ?? []
  const parts = partsByVehicle[vehicle.id] ?? []

  const activeDiagramId = diagramId ?? pendingDiagramId ?? diagrams.find((d) => d.available)?.id ?? diagrams[0]?.id
  const activeDiagram = diagrams.find((d) => d.id === activeDiagramId) ?? diagrams[0]

  const partParam = searchParams.get('part')
  const [selectedPartId, setSelectedPartId] = useState<string | null>(partParam)

  useEffect(() => {
    if (pendingDiagramId && !diagramId) {
      navigate(`${vehicle.route}/${pendingDiagramId}`, { replace: true })
    }
  }, [pendingDiagramId, diagramId, navigate, vehicle.route])

  useEffect(() => {
    const partToOpen = pendingPartId ?? partParam
    if (partToOpen) {
      setSelectedPartId(partToOpen)
      if (pendingPartId) {
        setPendingPartId(null)
      }
    }
  }, [pendingPartId, partParam, setPendingPartId])

  useEffect(() => {
    if (!diagramId && activeDiagram?.available) {
      navigate(`${vehicle.route}/${activeDiagram.id}`, { replace: true })
    }
  }, [diagramId, activeDiagram, navigate, vehicle.route])

  const selectedPart = selectedPartId ? (getPart(selectedPartId) ?? null) : null

  const handlePartClick = (partId: string) => {
    setSelectedPartId(partId)
    setSearchParams({ part: partId })
    setHighlightedPartIds([partId])
  }

  const handleClosePanel = () => {
    setSelectedPartId(null)
    setSearchParams({})
    setHighlightedPartIds([])
    setPendingDiagramId(null)
  }

  if (!activeDiagram) {
    return <p className="text-text-muted">No diagrams available.</p>
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">
          {vehicle.year} {vehicle.make}
        </p>
        <h1 className="text-2xl font-bold text-text">{vehicle.model}</h1>
        <p className="mt-1 font-mono text-sm text-text-muted">
          {vehicle.engine} · {vehicle.transmission}
        </p>
      </div>

      <DiagramTabs
        diagrams={diagrams}
        baseRoute={vehicle.route}
        accentColor={vehicle.accentColor}
      />

      {activeDiagram.available ? (
        <InteractiveDiagram
          diagram={activeDiagram}
          parts={parts}
          vehicle={vehicle}
          highlightedPartIds={highlightedPartIds}
          onPartClick={handlePartClick}
        />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-surface py-20">
          <Construction className="mb-4 h-12 w-12 text-text-muted" />
          <h3 className="text-lg font-semibold text-text">{activeDiagram.name} — In Progress</h3>
          <p className="mt-2 max-w-md text-center text-sm text-text-muted">
            This diagram view is scaffolded and ready for hotspots. Copy the Engine Bay pattern
            to add an interactive {activeDiagram.name.toLowerCase()} view.
          </p>
        </div>
      )}

      <PartDetailPanel
        part={selectedPart}
        vehicle={vehicle}
        open={!!selectedPart}
        onClose={handleClosePanel}
      />
    </div>
  )
}