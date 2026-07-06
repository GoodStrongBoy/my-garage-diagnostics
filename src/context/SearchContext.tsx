import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import type { SearchResult } from '../types'
import { searchParts } from '../utils/searchIndex'

interface SearchContextValue {
  query: string
  setQuery: (q: string) => void
  results: SearchResult[]
  highlightedPartIds: string[]
  setHighlightedPartIds: (ids: string[]) => void
  pendingPartId: string | null
  setPendingPartId: (id: string | null) => void
  pendingDiagramId: string | null
  setPendingDiagramId: (id: string | null) => void
  clearSearch: () => void
}

const SearchContext = createContext<SearchContextValue | null>(null)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [highlightedPartIds, setHighlightedPartIds] = useState<string[]>([])
  const [pendingPartId, setPendingPartId] = useState<string | null>(null)
  const [pendingDiagramId, setPendingDiagramId] = useState<string | null>(null)

  const results = useMemo(() => searchParts(query), [query])

  const clearSearch = useCallback(() => {
    setQuery('')
    setHighlightedPartIds([])
    setPendingPartId(null)
    setPendingDiagramId(null)
  }, [])

  const value = useMemo(
    () => ({
      query,
      setQuery,
      results,
      highlightedPartIds,
      setHighlightedPartIds,
      pendingPartId,
      setPendingPartId,
      pendingDiagramId,
      setPendingDiagramId,
      clearSearch,
    }),
    [query, results, highlightedPartIds, pendingPartId, pendingDiagramId, clearSearch],
  )

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
}

export function useSearchContext() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearchContext must be used within SearchProvider')
  return ctx
}