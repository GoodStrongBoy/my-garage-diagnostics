import type { Hotspot, Part } from '../../types'
import { cn } from '../../utils/cn'

const VIEWBOX_WIDTH = 800
const VIEWBOX_HEIGHT = 600

interface DiagramHotspotProps {
  hotspot: Hotspot
  part?: Part
  highlighted: boolean
  showLabel: boolean
  accentColor: string
  onClick: (partId: string) => void
}

function toSvgCoords(coords: number[], shape: Hotspot['shape']) {
  if (shape === 'rect') {
    const [xPct, yPct, wPct, hPct] = coords
    return {
      x: (xPct / 100) * VIEWBOX_WIDTH,
      y: (yPct / 100) * VIEWBOX_HEIGHT,
      width: (wPct / 100) * VIEWBOX_WIDTH,
      height: (hPct / 100) * VIEWBOX_HEIGHT,
    }
  }
  if (shape === 'circle') {
    const [xPct, yPct, rPct] = coords
    return {
      cx: (xPct / 100) * VIEWBOX_WIDTH,
      cy: (yPct / 100) * VIEWBOX_HEIGHT,
      r: (rPct / 100) * VIEWBOX_WIDTH,
    }
  }
  return null
}

export function DiagramHotspot({
  hotspot,
  part,
  highlighted,
  showLabel,
  accentColor,
  onClick,
}: DiagramHotspotProps) {
  const coords = toSvgCoords(hotspot.coords, hotspot.shape)
  if (!coords) return null

  const labelX = hotspot.labelPosition
    ? (hotspot.labelPosition.x / 100) * VIEWBOX_WIDTH
    : 0
  const labelY = hotspot.labelPosition
    ? (hotspot.labelPosition.y / 100) * VIEWBOX_HEIGHT
    : 0

  const commonProps = {
    className: cn(
      'cursor-pointer transition-all duration-200',
      highlighted && 'hotspot-highlight',
    ),
    fill: highlighted ? `${accentColor}40` : 'transparent',
    stroke: highlighted ? accentColor : 'transparent',
    strokeWidth: highlighted ? 2 : 0,
    onClick: () => onClick(hotspot.partId),
    onMouseEnter: (e: React.MouseEvent<SVGElement>) => {
      const el = e.currentTarget
      el.setAttribute('fill', `${accentColor}30`)
      el.setAttribute('stroke', accentColor)
      el.setAttribute('stroke-width', '1.5')
    },
    onMouseLeave: (e: React.MouseEvent<SVGElement>) => {
      if (highlighted) return
      const el = e.currentTarget
      el.setAttribute('fill', 'transparent')
      el.setAttribute('stroke', 'transparent')
      el.setAttribute('stroke-width', '0')
    },
  }

  return (
    <g>
      {hotspot.shape === 'rect' && 'width' in coords && (
        <rect
          x={coords.x}
          y={coords.y}
          width={coords.width}
          height={coords.height}
          rx={4}
          {...commonProps}
        />
      )}
      {hotspot.shape === 'circle' && 'cx' in coords && (
        <circle cx={coords.cx} cy={coords.cy} r={coords.r} {...commonProps} />
      )}
      {showLabel && part && hotspot.labelPosition && (
        <text
          x={labelX}
          y={labelY}
          textAnchor="middle"
          className="pointer-events-none select-none font-sans text-[11px] font-semibold"
          fill={accentColor}
        >
          {part.name.split(' ').slice(0, 2).join(' ')}
        </text>
      )}
    </g>
  )
}