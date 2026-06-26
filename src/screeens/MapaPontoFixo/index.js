import "leaflet/dist/leaflet.css";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";

const icon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export default function MapaPontoFixo() {

  const cananeia = [-25.0144, -47.9286];

  const registro = [-24.4971, -47.8449];

  return (

    <div
      style={{
        width: "100vw",
        height: "100vh"
      }}
    >

      <MapContainer
        center={[-24.75, -47.90]}
        zoom={9}
        style={{
          width: "100%",
          height: "100%"
        }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={cananeia}
          icon={icon}
        >
          <Popup>

            Cananéia

          </Popup>
        </Marker>

        <Marker
          position={registro}
          icon={icon}
        >
          <Popup>

            Registro

          </Popup>
        </Marker>

        <Polyline
          positions={[
            cananeia,
            registro
          ]}
          color="blue"
          weight={5}
        />

      </MapContainer>

    </div>

  );

}