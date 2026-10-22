type Coordinates = {
  latitude: number
  longitude: number
}

export function calculateDistance(
  origin: Coordinates,
  destination: Coordinates,
): number {
  const earthRadiusKm = 6371

  const toRadians = (degrees: number) => (degrees * Math.PI) / 180

  const latitudeDifference = toRadians(
    destination.latitude - origin.latitude,
  )
  const longitudeDifference = toRadians(
    destination.longitude - origin.longitude,
  )

  const originLatitude = toRadians(origin.latitude)
  const destinationLatitude = toRadians(destination.latitude)

  const a =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(originLatitude) *
      Math.cos(destinationLatitude) *
      Math.sin(longitudeDifference / 2) ** 2

  const centralAngle = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return earthRadiusKm * centralAngle
}
