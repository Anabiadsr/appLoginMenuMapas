import "leaflet/dist/leaflet.css";
import { useState } from "react";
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

const cidades = {
  "Cananéia": [-25.0144, -47.9286],
  "Registro": [-24.4971, -47.8449],
  "Cajati": [-24.7365, -48.1228],
  "Santos": [-23.9618, -46.3322],
  "São Paulo": [-23.5505, -46.6333]
};

export default function MapaDestinoRota() {

  const [origem, setOrigem] = useState("Cananéia");
  const [destino, setDestino] = useState("São Paulo");

  const [rota, setRota] = useState([]);
  const [distancia, setDistancia] = useState("");
  const [tempo, setTempo] = useState("");

  async function calcularRota() {

    const o = cidades[origem];
    const d = cidades[destino];

    const url =
      `https://router.project-osrm.org/route/v1/driving/${o[1]},${o[0]};${d[1]},${d[0]}?overview=full&geometries=geojson`;

    const resposta = await fetch(url);

    const dados = await resposta.json();

    const coordenadas =
      dados.routes[0].geometry.coordinates.map(item => [
        item[1],
        item[0]
      ]);

    setRota(coordenadas);

    setDistancia(
      (dados.routes[0].distance / 1000).toFixed(2)
    );

    setTempo(
      (dados.routes[0].duration / 60).toFixed(0)
    );
  }

  return (

    <div
      style={{
        width: "100vw",
        height: "100vh"
      }}
    >

      <div
        style={{
          position: "absolute",
          left: 10,
          top: 10,
          zIndex: 999,
          background: "#FFF",
          padding: 15,
          borderRadius: 10
        }}
      >

        <h3>Destino / Rota</h3>

        <p>Origem</p>

        <select
          value={origem}
          onChange={(e) => setOrigem(e.target.value)}
        >
          {
            Object.keys(cidades).map((cidade) => (

              <option
                key={cidade}
                value={cidade}
              >

                {cidade}

              </option>

            ))
          }
        </select>

        <p>Destino</p>

        <select
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
        >
          {
            Object.keys(cidades).map((cidade) => (

              <option
                key={cidade}
                value={cidade}
              >

                {cidade}

              </option>

            ))
          }
        </select>

        <br /><br />

        <button
          onClick={calcularRota}
        >
          Calcular Rota
        </button>

        <br /><br />

        <b>Distância:</b> {distancia} km

        <br />

        <b>Tempo:</b> {tempo} min

      </div>

      <MapContainer
        center={[-24.5, -47.7]}
        zoom={7}
        style={{
          width: "100%",
          height: "100%"
        }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker
          position={cidades[origem]}
          icon={icon}
        >
          <Popup>Origem</Popup>
        </Marker>

        <Marker
          position={cidades[destino]}
          icon={icon}
        >
          <Popup>Destino</Popup>
        </Marker>

        {
          rota.length > 0 && (

            <Polyline
              positions={rota}
              color="red"
              weight={6}
            />

          )
        }

      </MapContainer>

    </div>

  );

}