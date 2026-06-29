"use client"
import Image from "next/image";
import { MapPin, CheckCircle2 } from "lucide-react";
import dynamic from "next/dynamic"; // <-- 1. Importamos dynamic
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

import { BASE_DE_DATOS_TIENDAS } from "@/data/tienda";

// 2. Importamos el mapa dinámicamente desactivando el SSR (Server Side Rendering)
const MapaTienda = dynamic(() => import("@/components/mapaTienda"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-zinc-900/50">
      <p className="text-sm text-zinc-400 animate-pulse">
        Cargando mapa interactivo...
      </p>
    </div>
  ),
});

interface PageProps {
  params: Promise<{ tienda: string }>;
}

export default async function PaginaTienda({ params }: PageProps) {
  const { tienda } = await params;

  // Limpiamos la URL para que coincida con las llaves de nuestro diccionario (minúsculas)
  const slugTienda = tienda.toLowerCase();

  // Buscamos los datos en el diccionario importado
  const datosTienda = BASE_DE_DATOS_TIENDAS[slugTienda];

  // Pantalla de error si la tienda no existe
  if (!datosTienda) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center bg-zinc-900 text-zinc-50">
        <div>
          <h1 className="text-3xl font-bold mb-2">Tienda no encontrada</h1>
          <p className="text-zinc-400">
            La tienda {tienda} no existe en nuestro directorio.
          </p>
        </div>
      </div>
    );
  }

  // Si la tienda existe, pintamos todo el diseño
  return (
    <main className="min-h-screen bg-zinc-900 text-zinc-50 pb-16">
      {/* Encabezado Principal */}
      <header className="bg-green-900 border-b border-zinc-800 py-12">
        <div className="container mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-3 text-zinc-50">
            {datosTienda.nombre}
          </h1>
          <p className="text-zinc-400 text-lg">{datosTienda.slogan}</p>
        </div>
      </header>

      <div className="container mx-auto max-w-4xl px-4 mt-8 space-y-12">
        {/* Imagen Principal */}
        <section className="w-full relative h-[300px] md:h-[450px] rounded-xl overflow-hidden shadow-lg border border-zinc-800 bg-zinc-900/50">
          <Image
            src={datosTienda.imagenPrincipal}
            alt={`Fachada de ${datosTienda.nombre}`}
            fill
            className="object-cover"
            priority
          />
        </section>

        {/* Carrusel (Solo se muestra si hay imágenes en el array 'imagenesGaleria') */}
        {datosTienda.imagenesGaleria &&
          datosTienda.imagenesGaleria.length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold mb-6 text-zinc-100">
                Galería de Trabajos
              </h2>
              <div className="px-12">
                <Carousel className="w-full">
                  <CarouselContent>
                    {datosTienda.imagenesGaleria.map((src, index) => (
                      <CarouselItem
                        key={index}
                        className="md:basis-1/2 lg:basis-1/3"
                      >
                        <div className="p-1">
                          <Card className="overflow-hidden border border-zinc-800 shadow-sm bg-zinc-900">
                            <CardContent className="flex aspect-square items-center justify-center p-0 relative bg-zinc-950">
                              <Image
                                src={src}
                                alt={`Trabajo ${index + 1}`}
                                fill
                                className="object-cover rounded-md"
                              />
                            </CardContent>
                          </Card>
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-zinc-700 hover:text-white" />
                  <CarouselNext className="bg-zinc-800 border-zinc-700 text-zinc-100 hover:bg-zinc-700 hover:text-white" />
                </Carousel>
              </div>
            </section>
          )}

        {/* Especialidad (AHORA ES DINÁMICO) */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4 text-zinc-100">
            ¿En qué nos especializamos?
          </h2>
          <p className="text-zinc-400 leading-relaxed mb-6">
            En{" "}
            <strong className="text-zinc-200 font-semibold">
              {datosTienda.nombre}
            </strong>{" "}
            nuestra principal especialidad es:{" "}
            <span className="text-zinc-100 font-medium">
              {datosTienda.especialidad}
            </span>
            . {datosTienda.descripcionEspecialidad}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {datosTienda.beneficios.map((beneficio, i) => (
              <li
                key={i}
                className="flex items-center gap-2 text-sm text-zinc-300 font-medium"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                {beneficio}
              </li>
            ))}
          </ul>
        </section>

        {/* Ubicación y Mapa */}
        <section>
          <h2 className="text-2xl font-semibold mb-6 text-zinc-100">
            Encuéntranos Aquí
          </h2>
          <div className="mb-4 flex items-center gap-2 text-zinc-300">
            <MapPin className="h-5 w-5 text-red-500" />
            <p className="font-medium text-lg">{datosTienda.direccion}</p>
          </div>

          {/* 3. Contenedor del Mapa Leaflet */}
          <div className="w-full h-[400px] border border-zinc-800 rounded-xl overflow-hidden relative bg-zinc-900 z-0">
            <MapaTienda
              lat={datosTienda.lat || -12.046374} // Valores por defecto por si falta en tu BD
              lng={datosTienda.lng || -77.042793}
              nombreTienda={datosTienda.nombre}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
