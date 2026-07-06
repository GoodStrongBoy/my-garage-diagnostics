import type { Diagram, Part, Symptom, Vehicle } from '../types'
import vehiclesData from './vehicles.json'
import corvetteParts from './corvette/parts.json'
import corvetteDiagrams from './corvette/diagrams.json'
import corvetteSymptoms from './corvette/symptoms.json'
import f250Parts from './f250/parts.json'
import f250Diagrams from './f250/diagrams.json'
import f250Symptoms from './f250/symptoms.json'

export const vehicles = vehiclesData as Vehicle[]

export const partsByVehicle: Record<string, Part[]> = {
  'corvette-c4': corvetteParts as Part[],
  'f250-hd': f250Parts as Part[],
}

export const diagramsByVehicle: Record<string, Diagram[]> = {
  'corvette-c4': corvetteDiagrams as Diagram[],
  'f250-hd': f250Diagrams as Diagram[],
}

export const symptomsByVehicle: Record<string, Symptom[]> = {
  'corvette-c4': corvetteSymptoms as Symptom[],
  'f250-hd': f250Symptoms as Symptom[],
}

export const allParts: Part[] = [...corvetteParts, ...f250Parts] as Part[]
export const allSymptoms: Symptom[] = [...corvetteSymptoms, ...f250Symptoms] as Symptom[]

export function getVehicle(id: string): Vehicle | undefined {
  return vehicles.find((v) => v.id === id)
}

export function getPart(id: string): Part | undefined {
  return allParts.find((p) => p.id === id)
}

export function getDiagramForPart(vehicleId: string, partId: string): Diagram | undefined {
  const diagrams = diagramsByVehicle[vehicleId] ?? []
  return diagrams.find((d) => d.available && d.hotspots.some((h) => h.partId === partId))
}