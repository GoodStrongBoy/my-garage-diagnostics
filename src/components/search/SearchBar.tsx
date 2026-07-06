import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useSearch } from '../../hooks/useSearch'
import { SearchResults } from './SearchResults'

export function SearchBar() {
  const { query, setQuery, results, clearSearch } = useSearch()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search symptoms or parts… (e.g. optispark, battery drain)"
          className="w-full rounded-lg border border-border bg-surface py-2 pl-10 pr-10 text-sm text-text placeholder:text-text-muted focus:border-accent-corvette focus:outline-none focus:ring-1 focus:ring-accent-corvette"
        />
        {query && (
          <button
            onClick={() => {
              clearSearch()
              setOpen(false)
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {open && query && <SearchResults results={results} onClose={() => setOpen(false)} />}
    </div>
  )
}