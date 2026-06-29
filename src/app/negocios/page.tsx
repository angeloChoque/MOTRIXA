import Image from "next/image";
import Link from "next/link";
import React from "react";

type Service = {
  id: number;
  title: string;
  category: string;
  provider?: string;
  rating?: number;
  reviews?: number;
  price?: string;
  image: string; // ruta pública, p.e. "/image/imagen1_tienda_1.png"
  country?: string;
  region?: string;
  district?: string;
};

const SAMPLE_SERVICES: Service[] = [
  {
    id: 1,
    title: "Reparación integral de autos y motos",
    category: "Automotriz",
    provider: "TecnoFix Motores",
    rating: 4.8,
    reviews: 132,
    price: "S/ 40",
    image: "/image/imagen1_tienda_1.png",
    country: "Perú",
    region: "Lima",
    district: "Miraflores",
  },
  {
    id: 2,
    title: "Diagnóstico electrónico y escáner de motor",
    category: "Automotriz",
    provider: "AutoDiag Expert",
    rating: 4.6,
    reviews: 88,
    price: "S/ 60",
    image: "/image/imagen1_tienda_2.png",
    country: "Perú",
    region: "Lima",
    district: "San Isidro",
  },
  {
    id: 3,
    title: "Mantenimiento preventivo y cambio de aceite",
    category: "Automotriz",
    provider: "LubriCar Arequipa",
    rating: 4.7,
    reviews: 64,
    price: "S/ 80",
    image: "/image/imagen1_tienda_3.png",
    country: "Perú",
    region: "Arequipa",
    district: "Cayma",
  },
];

export default function NegociosPage() {
  const services = SAMPLE_SERVICES; // reemplaza por datos reales o importa desde /src/lib/data

  return (
    <main className="min-h-screen py-8">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-2xl font-bold mb-4">Negocios / Servicios</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/service/${s.id}`}
              className="group block rounded-lg border bg-white/80 dark:bg-card p-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <article className="flex flex-col h-full">
                <div className="relative h-44 w-full overflow-hidden rounded-t-lg bg-gray-100">
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="p-4 flex flex-1 flex-col">
                  <h2 className="text-lg font-semibold line-clamp-2">
                    {s.title}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {s.category} · {s.provider}
                  </p>

                  <div className="mt-3 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{s.price}</span>
                      <span className="text-muted-foreground">
                        · {s.rating} ⭐ ({s.reviews})
                      </span>
                    </div>
                    <div className="text-right text-muted-foreground text-xs">
                      {s.district}, {s.region}
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
