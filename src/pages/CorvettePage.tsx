import { getVehicle } from '../data'
import { VehiclePage } from '../components/vehicle/VehiclePage'

export function CorvettePage() {
  const vehicle = getVehicle('corvette-c4')
  if (!vehicle) return null
  return <VehiclePage vehicle={vehicle} />
}