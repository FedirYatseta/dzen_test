import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { pinsForOrders } from '../../data/orderLocations.ts'
import { useI18n } from '../../contexts/locale'
import type { Order } from '../../types/catalog.ts'
import 'leaflet/dist/leaflet.css'

const markerStyle = {
  color: '#5d8f28',
  fillColor: '#79bd36',
  fillOpacity: 0.95,
  weight: 2,
}

const OrdersMap = ({ orders }: { orders: Order[] }) => {
  const { t } = useI18n()
  const pins = pinsForOrders(orders)
  if (!pins.length) return null

  return (
    <section className="inventory__map-section" aria-label={t('dashboard.map')}>
      <h2>{t('dashboard.map')}</h2>
      <MapContainer
        className="inventory__map"
        center={[49.0, 31.3]}
        zoom={6}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {pins.map((pin) => (
          <CircleMarker
            center={[pin.latitude, pin.longitude]}
            pathOptions={markerStyle}
            radius={9}
            key={pin.id}
          >
            <Popup>
              <span className="inventory__map-popup">
                <Link to={`/orders/${pin.id}`}>{pin.title}</Link>
                <small>{t(pin.cityKey)}</small>
              </span>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </section>
  )
}

export default OrdersMap
