import Fuse from 'fuse.js'
import type { SearchResult } from '../types'
import { allParts, allSymptoms, diagramsByVehicle, getVehicle } from '../data'

interface SearchableItem {
  id: string
  type: 'part' | 'symptom'
  title: string
  subtitle: string
  vehicleId: string
  partIds: string[]
  diagramId?: string
  searchText: string
}

function buildSearchableItems(): SearchableItem[] {
  const items: SearchableItem[] = []

  for (const part of allParts) {
    const vehicle = getVehicle(part.vehicleId)
    const diagram = diagramsByVehicle[part.vehicleId]?.find(
      (d) => d.available && d.hotspots.some((h) => h.partId === part.id),
    )

    items.push({
      id: `part-${part.id}`,
      type: 'part',
      title: part.name,
      subtitle: vehicle?.name ?? part.vehicleId,
      vehicleId: part.vehicleId,
      partIds: [part.id],
      diagramId: diagram?.id,
      searchText: [
        part.name,
        part.description,
        ...part.tags,
        ...part.commonIssues,
      ].join(' '),
    })
  }

  for (const symptom of allSymptoms) {
    const vehicle = getVehicle(symptom.vehicleId)
    const diagram = diagramsByVehicle[symptom.vehicleId]?.find(
      (d) => d.available && d.hotspots.some((h) => symptom.partIds.includes(h.partId)),
    )

    items.push({
      id: `symptom-${symptom.query}`,
      type: 'symptom',
      title: symptom.query,
      subtitle: `${vehicle?.name ?? symptom.vehicleId} — Symptom`,
      vehicleId: symptom.vehicleId,
      partIds: symptom.partIds,
      diagramId: diagram?.id,
      searchText: [symptom.query, ...symptom.partIds].join(' '),
    })
  }

  return items
}

const searchableItems = buildSearchableItems()

const fuse = new Fuse(searchableItems, {
  keys: ['title', 'searchText', 'subtitle'],
  threshold: 0.4,
  includeScore: true,
})

export function searchParts(query: string): SearchResult[] {
  if (!query.trim()) return []

  return fuse.search(query, { limit: 12 }).map(({ item }) => ({
    id: item.id,
    type: item.type,
    title: item.title,
    subtitle: item.subtitle,
    vehicleId: item.vehicleId,
    partIds: item.partIds,
    diagramId: item.diagramId,
  }))
}