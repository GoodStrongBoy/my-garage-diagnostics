import { getVehicle } from '../data'
import { VehiclePage } from '../components/vehicle/VehiclePage'

export function F250Page() {
  const vehicle = getVehicle('f250-hd')
  if (!vehicle) return null
  return <VehiclePage vehicle={vehicle} />
}