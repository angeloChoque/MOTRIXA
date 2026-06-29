"use client";

import { useSession } from "next-auth/react";
import {
  User,
  Mail,
  ShieldCheck,
  Car,
  Wrench,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image"; // <-- Importamos Image de Next.js

export default function ProfilePage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-zinc-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="min-h-[calc(100vh-4rem)] bg-zinc-950 flex flex-col items-center justify-center text-zinc-300">
        <AlertTriangle className="h-16 w-16 text-yellow-500 mb-4" />
        <h1 className="text-2xl font-bold text-white mb-2">Acceso Denegado</h1>
        <p className="mb-6 text-zinc-400">
          Debes iniciar sesión para ver tu perfil.
        </p>
        <Link
          href="/"
          className="bg-green-500 text-zinc-950 px-6 py-2 rounded-md font-semibold hover:bg-green-600 transition-colors"
        >
          Ir al Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-950 text-zinc-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Mi Cuenta</h1>
          <p className="text-zinc-400 mt-1">
            Gestiona tu información personal y preferencias.
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-lg">
          <div className="relative">
            {session?.user?.image ? (
              /* Usamos <Image /> en lugar de <img> */
              <Image
                src={session.user.image}
                alt="Foto de perfil"
                width={128} // Requerido por Next.js
                height={128} // Requerido por Next.js
                className="w-32 h-32 rounded-full object-cover border-4 border-zinc-800 shadow-xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-zinc-800 flex items-center justify-center border-4 border-zinc-700 shadow-xl">
                <User className="h-16 w-16 text-zinc-500" />
              </div>
            )}
            <div
              className="absolute bottom-1 right-1 bg-green-500 p-1.5 rounded-full border-2 border-zinc-900"
              title="Cuenta Verificada"
            >
              <ShieldCheck className="h-4 w-4 text-zinc-950" />
            </div>
          </div>

          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
                {session?.user?.name || "Usuario Sin Nombre"}
              </h2>
              <div className="flex items-center justify-center md:justify-start text-zinc-400 mt-1 gap-2">
                <Mail className="h-4 w-4" />
                <span>{session?.user?.email || "Sin correo registrado"}</span>
              </div>
            </div>

            <div className="inline-block bg-zinc-950 border border-green-500/30 px-3 py-1.5 rounded-full text-xs font-medium text-green-400">
              Cuenta Cliente Estandar
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Car className="h-5 w-5 text-green-500" />
                Mis Vehículos
              </h3>
              <span className="text-xs font-medium bg-zinc-800 text-zinc-400 px-2 py-1 rounded">
                Próximamente
              </span>
            </div>
            <p className="text-zinc-500 text-sm mb-4">
              Aquí podrás registrar la marca, modelo y año de tus vehículos para
              recibir recomendaciones de mantenimiento más precisas.
            </p>
            <button
              disabled
              className="w-full bg-zinc-800 text-zinc-500 py-2 rounded-lg text-sm font-medium border border-zinc-700 cursor-not-allowed"
            >
              + Agregar Vehículo
            </button>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Wrench className="h-5 w-5 text-green-500" />
                Historial de Servicios
              </h3>
              <span className="text-xs font-medium bg-zinc-800 text-zinc-400 px-2 py-1 rounded">
                Próximamente
              </span>
            </div>
            <p className="text-zinc-500 text-sm mb-4">
              Lleva el control de todos los mantenimientos, auxilios mecánicos y
              reparaciones que realices a través de nuestra plataforma.
            </p>
            <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-zinc-800 rounded-lg bg-zinc-950/50">
              <p className="text-zinc-600 text-sm">
                Aún no hay servicios registrados
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
