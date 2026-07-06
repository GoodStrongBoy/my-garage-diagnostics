import { NavLink } from 'react-router-dom'
import { Car, ClipboardList, Home, Wrench, X } from 'lucide-react'
import { cn } from '../../utils/cn'
import { vehicles } from '../../data'

interface SidebarProps {
  open: boolean
  onClose: () => void
  collapsed: boolean
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-surface-raised text-text'
      : 'text-text-muted hover:bg-surface-raised hover:text-text',
  )

export function Sidebar({ open, onClose, collapsed }: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r border-border bg-surface transition-transform duration-200 md:static md:translate-x-0',
          collapsed ? 'w-16' : 'w-60',
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <Wrench className="h-5 w-5 text-accent-corvette" />
              <span className="text-sm font-semibold tracking-tight">My Garage</span>
            </div>
          )}
          <button
            onClick={onClose}
            className="rounded p-1 text-text-muted hover:text-text md:hidden"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          <NavLink to="/" end className={navLinkClass} onClick={onClose}>
            <Home className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Dashboard</span>}
          </NavLink>

          <div className={cn('pt-4 pb-1', collapsed ? 'text-center' : 'px-3')}>
            {!collapsed && (
              <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                Vehicles
              </span>
            )}
          </div>

          {vehicles.map((v) => (
            <NavLink
              key={v.id}
              to={v.route}
              className={navLinkClass}
              onClick={onClose}
            >
              <Car className="h-4 w-4 shrink-0" style={{ color: v.accentColor }} />
              {!collapsed && <span>{v.model}</span>}
            </NavLink>
          ))}

          <div className="pt-4">
            <NavLink to="/maintenance" className={navLinkClass} onClick={onClose}>
              <ClipboardList className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Maintenance Log</span>}
            </NavLink>
          </div>
        </nav>

        {!collapsed && (
          <div className="border-t border-border p-4">
            <p className="text-xs text-text-muted">Diagnostics v1.0</p>
          </div>
        )}
      </aside>
    </>
  )
}