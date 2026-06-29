"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Arreglo para que los íconos de Leaflet carguen correctamente en Next.js
const iconoPersonalizado = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapaProps {
  lat: number;
  lng: number;
  nombreTienda: string;
}

export default function MapaTienda({ lat, lng, nombreTienda }: MapaProps) {
  const posicion: [number, number] = [lat, lng];

  // Forzamos a que Leaflet recargue su tamaño para evitar glitches visuales
  useEffect(() => {
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 200);
  }, []);

  return (
    <MapContainer
      center={posicion}
      zoom={15}
      style={{ height: "100%", width: "100%", zIndex: 0 }}
      scrollWheelZoom={false}
    >
<TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <Marker position={posicion} icon={iconoPersonalizado}>
        <Popup>
          <strong className="text-zinc-900">{nombreTienda}</strong>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
