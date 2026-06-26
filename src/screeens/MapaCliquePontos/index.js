import "leaflet/dist/leaflet.css";

import { useState } from "react";
import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMapEvents
} from "react-leaflet";

const icon = new L.Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function EventosMapa({ pontos, setPontos }) {

  useMapEvents({

    click(e){

      if(pontos.length < 2){

        setPontos([
          ...pontos,
          [e.latlng.lat, e.latlng.lng]
        ]);

      }

    }

  });

  return null;

}

export default function MapaCliquePontos(){

  const [pontos, setPontos] = useState([]);

  function limparMapa(){

    setPontos([]);

  }

  return(

    <div
      style={{
        width:"100vw",
        height:"100vh"
      }}
    >

      <div
        style={{
          position:"absolute",
          zIndex:999,
          top:10,
          left:10,
          background:"#FFF",
          padding:15,
          borderRadius:10
        }}
      >

        <h3>Clique em dois pontos</h3>

        <button
          onClick={limparMapa}
        >
          Limpar
        </button>

      </div>

      <MapContainer
        center={[-24.7,-47.8]}
        zoom={8}
        style={{
          width:"100%",
          height:"100%"
        }}
      >

        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <EventosMapa
          pontos={pontos}
          setPontos={setPontos}
        />

        {
          pontos.map((item,index)=>(

            <Marker
              key={index}
              position={item}
              icon={icon}
            >

              <Popup>

                Ponto {index+1}

              </Popup>

            </Marker>

          ))
        }

        {
          pontos.length===2 && (

            <Polyline

              positions={pontos}

              color="blue"

              weight={6}

            />

          )
        }

      </MapContainer>

    </div>

  );

}