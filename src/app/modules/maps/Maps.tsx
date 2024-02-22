import {LatLng, divIcon} from 'leaflet'
import {
  Circle,
  FeatureGroup,
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  SVGOverlay,
  TileLayer,
  useMapEvents,
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import {QueryResponseProvider, useQueryResponse} from './core/MapQueryResponseProvider'
import {useMemo} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'

const bounds = [
  new LatLng(-6.937332868878443, 107.55615234375001).toBounds(100000),
  new LatLng(-8.581021215641842, 115.22460937500001).toBounds(100000),
  new LatLng(-6.18424616128059, 106.78710937500001).toBounds(100000),
  new LatLng(3.5572827265412794, 98.61328125).toBounds(100000),
]

const svgIcon = ({color}) =>
  divIcon({
    html: `<svg
    width="10"
    height="10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        r='5'
        cx='5'
        cy='5'
        fill='${color}'
      />
    </svg>`,
    iconSize: [10, 10],
    // iconAnchor: [0, 0],
  })

const Clicker = () => {
  const map = useMapEvents({
    click(e) {
      console.log(e)
      // console.log(`${e.latlng.lat}, ${e.latlng.lng}`)
    },
  })
  return null
}

const Maps = () => {
  const {response} = useQueryResponse()

  const data = useMemo(() => {
    return response?.response?.data
  }, [response])

  return (
    <>
      <div className='row'>
        <div className='col-12' style={{height: '500px'}}>
          <MapContainer
            center={[-1.143, 118.318]}
            zoom={5}
            scrollWheelZoom={false}
            className='w-100'
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
            />
            <Clicker />
            {(data || []).map((bound) => (
              <Marker
                key={bound.outlet_guid}
                position={[
                  parseFloat(bound.outlet_latitude ?? '0.0'),
                  parseFloat(bound.outlet_longitude ?? ''),
                ]}
                icon={svgIcon({color: bound.sales_rate?.color?.hex ?? ''}) as any}
              >
                <Popup>
                  <div
                    className='row text-start'
                    style={{minWidth: '400px', position: 'relative', overflow: 'hidden'}}
                  >
                    <div className='col-12 mb-3'>
                      <h3>{bound?.outlet_name}</h3>
                    </div>
                    <span className='col-4'>Total Sales</span>
                    <span className='col-8'>
                      <>
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber value={bound?.total_sales || 0} />
                        </IntlProvider>{' '}
                      </>
                    </span>
                    <span className='col-4'>Total Quantity</span>
                    <span className='col-8'>{bound.total_quantity}</span>
                    <span className='col-4'>Sales Target</span>
                    <span className='col-8'>
                      <>
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber value={bound?.sales_target || 0} />
                        </IntlProvider>{' '}
                      </>
                    </span>
                    <span className='col-4'>Quantity Target</span>
                    <span className='col-8'>{bound.quantity_target}</span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </>
  )
}

const MapsWrapper = () => {
  return (
    <QueryResponseProvider>
      <Maps />
    </QueryResponseProvider>
  )
}

export default MapsWrapper
