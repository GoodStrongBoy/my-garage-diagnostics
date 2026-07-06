import type { ComponentType } from 'react'
import type { Diagram, Part, Vehicle } from '../../types'
import { CorvetteEngineBay } from './diagrams/CorvetteEngineBay'
import { DiagramHotspot } from './DiagramHotspot'
import { useIsMobile } from '../../hooks/useMediaQuery'

const diagramComponents: Record<string, ComponentType> = {
  CorvetteEngineBay,
}

interface InteractiveDiagramProps {
  diagram: Diagram
  parts: Part[]
  vehicle: Vehicle
  highlightedPartIds: string[]
  onPartClick: (partId: string) => void
}

export function InteractiveDiagram({
  diagram,
  parts,
  vehicle,
  highlightedPartIds,
  onPartClick,
}: InteractiveDiagramProps) {
  const isMobile = useIsMobile()
  const DiagramSvg = diagramComponents[diagram.component]

  if (!DiagramSvg) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-border bg-surface text-text-muted">
        Diagram component not found: {diagram.component}
      </div>
    )
  }

  const partsMap = Object.fromEntries(parts.map((p) => [p.id, p]))

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-[#141720]">
      <svg
        viewBox="0 0 800 600"
        className="h-auto w-full"
        role="img"
        aria-label={`${vehicle.model} ${diagram.name} interactive diagram`}
      >
        <DiagramSvg />
        <g>
          {diagram.hotspots.map((hotspot) => (
            <DiagramHotspot
              key={hotspot.partId}
              hotspot={hotspot}
              part={partsMap[hotspot.partId]}
              highlighted={highlightedPartIds.includes(hotspot.partId)}
              showLabel={!isMobile}
              accentColor={vehicle.accentColor}
              onClick={onPartClick}
            />
          ))}
        </g>
      </svg>
    </div>
  )
}