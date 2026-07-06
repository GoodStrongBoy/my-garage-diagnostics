export interface Vehicle {
  id: string
  name: string
  year: number
  make: string
  model: string
  engine: string
  transmission: string
  accentColor: string
  route: string
}

export interface Part {
  id: string
  vehicleId: string
  name: string
  description: string
  commonIssues: string[]
  diagnosticSteps: string[]
  maintenanceTips: string[]
  specs: { label: string; value: string }[]
  resources: { title: string; url: string }[]
  tags: string[]
}

export interface Hotspot {
  partId: string
  shape: 'rect' | 'circle' | 'polygon'
  coords: number[]
  labelPosition?: { x: number; y: number }
}

export interface Diagram {
  id: string
  vehicleId: string
  name: string
  component: string
  hotspots: Hotspot[]
  available: boolean
}

export interface Symptom {
  query: string
  partIds: string[]
  vehicleId: string
}

export interface MaintenanceEntry {
  id: string
  vehicleId: string
  date: string
  mileage: number
  notes: string
  photoPlaceholder?: string
}

export interface SearchResult {
  id: string
  type: 'part' | 'symptom'
  title: string
  subtitle: string
  vehicleId: string
  partIds: string[]
  diagramId?: string
}