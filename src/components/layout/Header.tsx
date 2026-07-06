import { useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { SearchBar } from '../search/SearchBar'

interface HeaderProps {
  onMenuClick: () => void
}

const routeTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/corvette': 'Corvette C4',
  '/f250': 'F-250 HD',
  '/maintenance': 'Maintenance Log',
}

export function Header({ onMenuClick }: HeaderProps) {
  const location = useLocation()
  const basePath = '/' + (location.pathname.split('/')[1] || '')
  const title = routeTitles[basePath] ?? 'Diagnostics'

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-bg/95 px-4 backdrop-blur sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded p-1.5 text-text-muted hover:bg-surface-raised hover:text-text md:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <h1 className="hidden text-sm font-semibold text-text sm:block">{title}</h1>

      <div className="flex-1">
        <SearchBar />
      </div>
    </header>
  )
}