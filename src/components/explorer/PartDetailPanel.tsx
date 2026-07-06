import type { ReactNode } from 'react'
import { ExternalLink, X } from 'lucide-react'
import type { Part, Vehicle } from '../../types'
import { cn } from '../../utils/cn'
import { useIsMobile } from '../../hooks/useMediaQuery'

interface PartDetailPanelProps {
  part: Part | null
  vehicle: Vehicle
  open: boolean
  onClose: () => void
}

export function PartDetailPanel({ part, vehicle, open, onClose }: PartDetailPanelProps) {
  const isMobile = useIsMobile()

  if (!open || !part) return null

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 md:bg-transparent"
        onClick={onClose}
        aria-hidden
      />

      <div
        className={cn(
          'fixed z-50 flex flex-col border-border bg-surface shadow-2xl',
          isMobile
            ? 'inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl border-t'
            : 'right-0 top-14 bottom-0 w-full max-w-md border-l',
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <span
              className="inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase"
              style={{ backgroundColor: `${vehicle.accentColor}25`, color: vehicle.accentColor }}
            >
              {vehicle.model}
            </span>
            <h2 className="mt-1 text-lg font-bold text-text">{part.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1.5 text-text-muted hover:bg-surface-raised hover:text-text"
            aria-label="Close panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="text-sm leading-relaxed text-text-muted">{part.description}</p>

          <Section title="Common Issues">
            <ul className="space-y-1.5">
              {part.commonIssues.map((issue, i) => (
                <li key={i} className="flex gap-2 text-sm text-text-muted">
                  <span className="text-accent-corvette">•</span>
                  {issue}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="DIY Diagnostic Steps">
            <ol className="space-y-2">
              {part.diagnosticSteps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-text-muted">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-surface-raised font-mono text-xs font-bold text-text">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Section>

          <Section title="Maintenance Tips">
            <ul className="space-y-1.5">
              {part.maintenanceTips.map((tip, i) => (
                <li key={i} className="text-sm text-text-muted">• {tip}</li>
              ))}
            </ul>
          </Section>

          <Section title="Specs">
            <table className="w-full text-sm">
              <tbody>
                {part.specs.map((spec, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="py-2 pr-4 font-mono text-xs text-text-muted">{spec.label}</td>
                    <td className="py-2 font-medium text-text">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          {part.resources.length > 0 && (
            <Section title="Resources">
              <ul className="space-y-2">
                {part.resources.map((res, i) => (
                  <li key={i}>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-accent-f250 hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {res.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      </div>
    </>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6">
      <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-text">{title}</h3>
      {children}
    </div>
  )
}