export const orderLocations = [
  { orderId: 1, cityKey: 'cities.kyiv', latitude: 50.4501, longitude: 30.5234 },
  { orderId: 2, cityKey: 'cities.lviv', latitude: 49.8397, longitude: 24.0297 },
  { orderId: 3, cityKey: 'cities.odesa', latitude: 46.4825, longitude: 30.7233 },
]

export const pinsForOrders = (orders) =>
  orders.flatMap((order) => {
    const location = orderLocations.find((item) => item.orderId === order.id)
    if (!location) return []
    return [{
      id: order.id,
      title: order.title,
      cityKey: location.cityKey,
      latitude: location.latitude,
      longitude: location.longitude,
    }]
  })
