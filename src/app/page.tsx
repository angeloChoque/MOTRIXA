"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, Search, Wrench } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// ---------- Ubicaciones (país -> región -> distrito) ----------
const LOCATIONS: Record<string, Record<string, string[]>> = {
  Perú: {
    Lima: ["Miraflores", "San Isidro", "Surco", "Los Olivos"],
    Arequipa: ["Cercado", "Cayma", "Yanahuara"],
    Cusco: ["Cusco", "Wanchaq", "San Sebastián"],
  },
  México: {
    "Ciudad de México": ["Benito Juárez", "Coyoacán", "Cuauhtémoc"],
    Jalisco: ["Guadalajara", "Zapopan", "Tlaquepaque"],
  },
  Colombia: {
    "Bogotá D.C.": ["Chapinero", "Usaquén", "Suba"],
    Antioquia: ["Medellín", "Envigado", "Bello"],
  },
};

// ---------- Servicios ----------
type Service = {
  id: number;
  title: string;
  category: string;
  provider: string;
  rating: number;
  reviews: number;
  price: string;
  image: string;
  country: string;
  region: string;
  district: string;
};

const SERVICES: Service[] = [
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
  {
    id: 4,
    title: "Planchado, pintura y tratamiento de pintura",
    category: "Automotriz",
    provider: "AquaAuto Detailing",
    rating: 4.5,
    reviews: 51,
    price: "S/ 70",
    image: "/image/imagen1_tienda_4.png",
    country: "Perú",
    region: "Cusco",
    district: "Wanchaq",
  },
  {
    id: 5,
    title: "Reparación de aire acondicionado automotriz",
    category: "Automotriz",
    provider: "ClimaCar Total",
    rating: 4.9,
    reviews: 97,
    price: "$ 800 MXN",
    image: "/image/imagen1_tienda_5.png",
    country: "México",
    region: "Jalisco",
    district: "Zapopan",
  },
  {
    id: 6,
    title: "Mecánica general y auxilio mecánico a domicilio",
    category: "Automotriz",
    provider: "AutoPro Mexico",
    rating: 4.4,
    reviews: 73,
    price: "$ 500 MXN",
    image: "/image/imagen1_tienda_6.png",
    country: "México",
    region: "Ciudad de México",
    district: "Coyoacán",
  },
  {
    id: 7,
    title: "Instalación de alarmas y sonido para autos",
    category: "Automotriz",
    provider: "AudioClinic Express",
    rating: 4.7,
    reviews: 110,
    price: "$ 45.000 COP",
    image: "/image/imagen1_tienda_7.png",
    country: "Colombia",
    region: "Antioquia",
    district: "Medellín",
  },
  {
    id: 8,
    title: "Alineación, balanceo y revisión de frenos",
    category: "Automotriz",
    provider: "PitStop Bogota",
    rating: 4.6,
    reviews: 42,
    price: "$ 60.000 COP",
    image: "/image/imagen1_tienda_8.png",
    country: "Colombia",
    region: "Bogotá D.C.",
    district: "Chapinero",
  },
  {
    id: 9,
    title: "Reparación de cajas automáticas y embragues",
    category: "Automotriz",
    provider: "TransmiCare Olivos",
    rating: 4.8,
    reviews: 58,
    price: "S/ 90",
    image: "/image/imagen1_tienda_9.png",
    country: "Perú",
    region: "Lima",
    district: "Los Olivos",
  },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("Todos los países");
  const [region, setRegion] = useState("Todas las regiones");
  const [district, setDistrict] = useState("Todos los distritos");

  const regions =
    country !== "Todos los países" ? Object.keys(LOCATIONS[country] ?? {}) : [];
  const districts =
    country !== "Todos los países" && region !== "Todas las regiones"
      ? (LOCATIONS[country]?.[region] ?? [])
      : [];

  const results = useMemo(() => {
    return SERVICES.filter((s) => {
      const matchesQuery =
        query.trim() === "" ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.category.toLowerCase().includes(query.toLowerCase()) ||
        s.provider.toLowerCase().includes(query.toLowerCase());
      const matchesCountry =
        country === "Todos los países" || s.country === country;
      const matchesRegion =
        region === "Todas las regiones" || s.region === region;
      const matchesDistrict =
        district === "Todos los distritos" || s.district === district;
      return matchesQuery && matchesCountry && matchesRegion && matchesDistrict;
    });
  }, [query, country, region, district]);

  function handleCountry(value: string | null) {
    setCountry(value ?? "Todos los países");
    setRegion("Todas las regiones");
    setDistrict("Todos los distritos");
  }

  function handleRegion(value: string | null) {
    setRegion(value ?? "Todas las regiones");
    setDistrict("Todos los distritos");
  }

  function handleDistrict(value: string | null) {
    setDistrict(value ?? "Todos los distritos");
  }

  function clearFilters() {
    setQuery("");
    setCountry("Todos los países");
    setRegion("Todas las regiones");
    setDistrict("Todos los distritos");
  }

  const hasFilters =
    query !== "" ||
    country !== "Todos los países" ||
    region !== "Todas las regiones" ||
    district !== "Todos los distritos";

  return (
    <main className="min-h-screen bg-zinc-900 text-zinc-50 pb-12">
      {/* Hero */}
      <section className="border-b border-zinc-800 bg-green-900/60">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Encuentra servicios automotrices cerca de ti
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-zinc-400">
            Talleres y mecánicos verificados para el mantenimiento, diagnóstico
            y reparación de tu vehículo. Busca en el país, región y distrito más
            cercano y contacta al especialista ideal para ti.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        {/* Filtros */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative lg:col-span-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar servicio..."
                className="pl-9 bg-zinc-950 border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus-visible:ring-zinc-700"
                aria-label="Buscar servicio"
              />
            </div>

            <Select value={country} onValueChange={handleCountry}>
              <SelectTrigger
                aria-label="País"
                className="bg-zinc-950 border-zinc-800 text-zinc-100 focus:ring-zinc-700"
              >
                <SelectValue placeholder="País" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                <SelectItem value={"Todos los países"}>
                  Todos los países
                </SelectItem>
                {Object.keys(LOCATIONS).map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={region}
              onValueChange={handleRegion}
              disabled={country === "Todos los países"}
            >
              <SelectTrigger
                aria-label="Región"
                className="bg-zinc-950 border-zinc-800 text-zinc-100 focus:ring-zinc-700 disabled:opacity-50"
              >
                <SelectValue placeholder="Región" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                <SelectItem value={"Todas las regiones"}>
                  Todas las regiones
                </SelectItem>
                {regions.map((r) => (
                  <SelectItem key={r} value={r}>
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={district}
              onValueChange={handleDistrict}
              disabled={region === "Todas las regiones"}
            >
              <SelectTrigger
                aria-label="Distrito"
                className="bg-zinc-950 border-zinc-800 text-zinc-100 focus:ring-zinc-700 disabled:opacity-50"
              >
                <SelectValue placeholder="Distrito" />
              </SelectTrigger>
              <SelectContent className="bg-zinc-900 border-zinc-800 text-zinc-100">
                <SelectItem value={"Todos los distritos"}>
                  Todos los distritos
                </SelectItem>
                {districts.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
            <p className="text-sm font-medium text-zinc-400">
              {results.length}{" "}
              {results.length === 1
                ? "servicio encontrado"
                : "servicios encontrados"}
            </p>
            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-8 bg-zinc-800 rounded-xl hover:bg-zinc-700 text-zinc-200 font-medium transition-colors"
              >
                Limpiar filtros
              </Button>
            )}
          </div>
        </div>

        {/* Cards */}
        {results.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((s) => {
              // 2. Creamos la URL dinámica limpiando el nombre de la tienda (ej: TecnoFix -> tecnofix)
              const urlTienda = `/negocios/${encodeURIComponent(
                s.provider.toLowerCase().replace(/\s+/g, "-"),
              )}`;

              return (
                <Card
                  key={s.id}
                  className="flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-lg hover:shadow-black/20 border-zinc-800 bg-zinc-900 text-zinc-50"
                >
                  {/* 3. Convertimos el contenedor de la imagen en un Link */}
                  <Link
                    href={urlTienda}
                    className="group relative h-48 w-full shrink-0 overflow-hidden bg-zinc-950 block cursor-pointer"
                  >
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <Badge className="absolute left-1 top-2 bg-zinc-950/90 text-zinc-100 border-zinc-700 backdrop-blur-sm hover:bg-zinc-900 shadow-sm">
                      {s.category}
                    </Badge>
                  </Link>

                  <div className="flex flex-1 flex-col p-3">
                    <div className="mb-4">
                      {/* Opcional: También hacemos clickable el título del servicio para mejor experiencia de usuario */}
                      <Link href={urlTienda}>
                        <CardTitle className="line-clamp-2 min-h-[2.5rem] text-xl font-semibold leading-tight hover:text-zinc-300 transition-colors">
                          {s.title}
                        </CardTitle>
                      </Link>

                      <div className="mt-2 flex items-center gap-1.5 text-sm">
                        <Star className="size-4 fill-amber-500 text-amber-500" />
                        <span className="font-semibold text-zinc-200">
                          {s.rating}
                        </span>
                        <span className="text-zinc-500">
                          ({s.reviews} reseñas)
                        </span>
                      </div>
                    </div>

                    <div className="mt-auto space-y-1.5 text-sm text-zinc-400">
                      <p>
                        Por{" "}
                        {/* 4. Convertimos el nombre de la tienda en un Link */}
                        <Link
                          href={urlTienda}
                          className="font-medium text-zinc-200 hover:text-white transition-colors"
                        >
                          {s.provider}
                        </Link>
                      </p>
                      <p className="flex items-start gap-1">
                        <MapPin className="size-4 shrink-0 text-zinc-500 mt-0.5" />
                        <span className="line-clamp-2">
                          {s.district}, {s.region}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-zinc-950/50 p-3 pt-2 border-t border-zinc-800/50">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                        Desde
                      </span>
                      <span className="text-lg font-bold text-zinc-100">
                        {s.price}
                      </span>
                    </div>
                    <Link href={urlTienda}>
                      <Button
                        variant="outline"
                        className="rounded-full hover:bg-gray-700"
                      >
                        Ver Más
                      </Button>
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 text-center text-zinc-400">
            No se encontraron resultados.
          </div>
        )}
      </section>
    </main>
  );
}
