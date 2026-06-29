"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Ícono ROJO para los talleres
const iconoTaller = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Ícono AZUL para el usuario
const iconoUsuario = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Este subcomponente nos ayuda a mover la cámara del mapa cuando cambia la ubicación
function CentrarMapa({ centro }: { centro: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(centro, 13); // 13 es el nivel de zoom
  }, [centro, map]);
  return null;
}

interface Taller {
  id: string;
  nombre: string;
  direccion: string;
  especialidad: string;
  lat: number;
  lng: number;
}

export default function MapaEmergencia({ talleres }: { talleres: Taller[] }) {  // Estado para guardar las coordenadas del usuario.
  // Valor por defecto (San Martín de Porres, Lima) en caso de que rechace el permiso.
  const ubicacionPorDefecto: [number, number] = [-12.0298, -77.0560];
  const [ubicacionUsuario, setUbicacionUsuario] = useState<[number, number]>(ubicacionPorDefecto);
  const [permisoConcedido, setPermisoConcedido] = useState(false);

  useEffect(() => {
    // Solucionar glitch visual de Leaflet en Next.js
    setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 200);

    // Solicitar ubicación al navegador
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUbicacionUsuario([position.coords.latitude, position.coords.longitude]);
          setPermisoConcedido(true);
        },
        (error) => {
          console.warn("Ubicación denegada o no disponible:", error);
        }
      );
    }
  }, []);

  return (
    <MapContainer
      center={ubicacionUsuario}
      zoom={13}
      style={{ height: "100%", width: "100%", zIndex: 0 }}
      scrollWheelZoom={true}
    >
      <CentrarMapa centro={ubicacionUsuario} />
      
      {/* Usamos el estilo claro/voyager para que los pines resalten más */}
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {/* 1. Dibujar el punto azul del usuario (solo si dio permiso) */}
      {permisoConcedido && (
        <Marker position={ubicacionUsuario} icon={iconoUsuario}>
          <Popup>
            <strong>📍 Estás aquí</strong><br />
            Tu ubicación actual.
          </Popup>
        </Marker>
      )}

      {/* 2. Dibujar todos los talleres en rojo */}
      {talleres.map((taller) => (
        <Marker key={taller.id} position={[taller.lat, taller.lng]} icon={iconoTaller}>
          <Popup>
            <strong className="text-red-600">{taller.nombre}</strong><br />
            {taller.especialidad}<br />
            <span className="text-xs text-gray-500">{taller.direccion}</span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}