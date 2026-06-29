import React from "react";
import dynamic from "next/dynamic";

// Importamos el mapa apagando el SSR (Server Side Rendering)
const MapaEmergencia = dynamic(() => import("@/components/mapaEmergencia"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center">
        <svg
          className="w-10 h-10 text-blue-500 animate-spin mb-3"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <p className="text-gray-500 font-medium">Buscando tu ubicación...</p>
      </div>
    </div>
  ),
});

// Añadimos 'lat' y 'lng' a los datos para poder dibujarlos
const talleresEmergencia = [
  {
    id: "autopro-mexico",
    nombre: "AutoPro Mexico",
    direccion: "Coyoacán, Ciudad de México",
    especialidad: "Auxilio mecánico a domicilio 24/7",
    distancia: "A 2.5 km",
    lat: 19.3498,
    lng: -99.1623,
  },
  {
    id: "tecnofix-motores",
    nombre: "TecnoFix Motores",
    direccion: "Miraflores, Lima",
    especialidad: "Reparación integral de autos y motos",
    distancia: "A 4.1 km",
    lat: -12.121342,
    lng: -77.031522,
  },
  {
    id: "transmicare-olivos",
    nombre: "TransmiCare Olivos",
    direccion: "Los Olivos, Lima",
    especialidad: "Grúa y reparación de transmisión",
    distancia: "A 5.8 km",
    lat: -11.9965,
    lng: -77.0717,
  },
  {
    id: "pitstop-bogota",
    nombre: "PitStop Bogotá",
    direccion: "Chapinero, Bogotá D.C.",
    especialidad: "Frenos de emergencia y suspensión",
    distancia: "A 7.2 km",
    lat: 4.6465,
    lng: -74.0621,
  },
];

const EmergenciaPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Banner de Alerta Urgente */}
      <div className="bg-red-600 text-white px-4 py-3 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-center text-sm sm:text-base font-medium text-center">
          <svg
            className="w-6 h-6 mr-2 animate-pulse shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          Si estás en una vía rápida, enciende tus luces intermitentes y
          colócate en un lugar seguro antes de pedir ayuda.
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Cabecera de la página */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
            Central de Emergencias 24/7
          </h1>
          <p className="text-gray-600 text-lg">
            Encuentra el taller más cercano a tu ubicación o solicita auxilio
            mecánico inmediato.
          </p>
        </div>

        {/* Contenedor Principal (Mapa + Lista) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sección Izquierda: Mapa */}
          <div className="lg:col-span-2 flex flex-col">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-grow flex flex-col min-h-[500px]">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
                <span className="font-semibold text-gray-700">
                  Tu ubicación en tiempo real
                </span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
                  GPS Activo
                </span>
              </div>

              {/* AQUI RENDERIZAMOS EL MAPA REAL */}
              <div className="flex-grow relative z-0">
                <MapaEmergencia talleres={talleresEmergencia} />
              </div>
            </div>
          </div>

          {/* Sección Derecha: Talleres Cercanos */}
          <div className="flex flex-col space-y-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              Talleres Disponibles
              <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                {talleresEmergencia.length} cerca
              </span>
            </h2>

            <div className="flex-grow overflow-y-auto pr-2 space-y-4 max-h-[500px]">
              {talleresEmergencia.map((taller) => (
                <div
                  key={taller.id}
                  className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-900">{taller.nombre}</h3>
                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      {taller.distancia}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1 flex items-center">
                    <svg
                      className="w-4 h-4 mr-1 text-gray-400 shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                    </svg>
                    {taller.direccion}
                  </p>
                  <p className="text-sm text-gray-700 font-medium mb-4">
                    {taller.especialidad}
                  </p>

                  <div className="flex space-x-2">
                    <button className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-4 rounded-lg flex justify-center items-center transition-colors">
                      Llamar
                    </button>
                    <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg flex justify-center items-center transition-colors">
                      Ruta
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sección Extra: Pasos a seguir */}
        <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            ¿Qué hacer mientras llega la ayuda?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-xl font-bold">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Asegura el perímetro
              </h4>
              <p className="text-sm text-gray-600">
                Coloca tus triángulos de seguridad a 30 metros por detrás de tu
                vehículo para advertir a otros conductores.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-xl font-bold">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Mantente a salvo
              </h4>
              <p className="text-sm text-gray-600">
                Si el tráfico es denso, espera dentro del auto con el cinturón
                puesto. Si es seguro, espera detrás de la barrera de contención.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mb-4">
                <span className="text-xl font-bold">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">
                Ten tus datos a la mano
              </h4>
              <p className="text-sm text-gray-600">
                Al contactar al taller, prepárate para dar tu ubicación exacta,
                marca, modelo y una breve descripción de la falla.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergenciaPage;
