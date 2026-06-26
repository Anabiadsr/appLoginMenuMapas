import "leaflet/dist/leaflet.css";

import L from "leaflet";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polygon
} from "react-leaflet";

const icon = new L.Icon({

  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",

  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",

  iconSize:[25,41],

  iconAnchor:[12,41]

});

export default function MapaPoligono(){

const pontos=[

[-25.0144,-47.9286], // Cananéia

[-24.4971,-47.8449], // Registro

[-23.5505,-46.6333]  // São Paulo

];

return(

<div

style={{

width:"100vw",

height:"100vh"

}}

>

<MapContainer

center={[-24.5,-47.5]}

zoom={7}

style={{

width:"100%",

height:"100%"

}}

>

<TileLayer

url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

/>

<Polygon

positions={pontos}

pathOptions={{

color:"green",

fillColor:"green",

fillOpacity:0.5,

weight:4

}}

/>

{

pontos.map((ponto,index)=>(

<Marker

key={index}

position={ponto}

icon={icon}

>

<Popup>

Cidade {index+1}

</Popup>

</Marker>

))

}

</MapContainer>

</div>

);

}