import {LatLng} from 'leaflet'
import {MapContainer, SVGOverlay, TileLayer, useMapEvents} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const bounds = [
  new LatLng(-6.937332868878443, 107.55615234375001).toBounds(100000),
  new LatLng(-8.581021215641842, 115.22460937500001).toBounds(100000),
  new LatLng(-6.18424616128059, 106.78710937500001).toBounds(100000),
  new LatLng(3.5572827265412794, 98.61328125).toBounds(100000),
]

const Clicker = () => {
  const map = useMapEvents({
    click(e) {
      console.log(`${e.latlng.lat}, ${e.latlng.lng}`)
    },
  })
  return null
}

const Maps = () => {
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
            {bounds.map((bound) => (
              <SVGOverlay attributes={{stroke: 'red'}} bounds={bound}>
                <circle
                  r='5'
                  cx='10'
                  cy='10'
                  fill='red'
                  stroke='green'
                  strokeOpacity={0.4}
                  strokeWidth={4}
                />
              </SVGOverlay>
            ))}
          </MapContainer>
        </div>
      </div>
    </>
  )
}

export default Maps
