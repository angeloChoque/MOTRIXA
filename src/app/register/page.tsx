"use client";
import { FormEvent, useState } from "react";
import axios, { AxiosError } from "axios";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

function Signup() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData(event.currentTarget);
      const signupResponse = await axios.post("/api/auth/signup", {
        email: formData.get("email"),
        password: formData.get("password"),
        fullname: formData.get("fullname"),
      });

      const res = await signIn("credentials", {
        email: signupResponse.data.email,
        password: formData.get("password"),
        redirect: false,
      });

      if (res?.ok) return router.push("/");
      if (res?.error) setError(res.error);
    } catch (error) {
      if (error instanceof AxiosError) {
        setError(error.response?.data.message || "Error al registrarse");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-zinc-950">
      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl w-full max-w-sm shadow-2xl"
      >
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Crear cuenta
        </h1>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 text-sm p-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="text-sm text-zinc-400 block mb-1.5 ml-1">
              Nombre completo
            </label>
            <input
              type="text"
              placeholder="Juan Pérez"
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              name="fullname"
              required
            />
          </div>

          <div>
            <label className="text-sm text-zinc-400 block mb-1.5 ml-1">
              Email
            </label>
            <input
              type="email"
              placeholder="nombre@ejemplo.com"
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              name="email"
              required
            />
          </div>

          <div>
            <label className="text-sm text-zinc-400 block mb-1.5 ml-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full bg-zinc-950 border border-zinc-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              name="password"
              required
            />
          </div>
        </div>

        <button
          disabled={isLoading}
          className="w-full bg-green-600 hover:bg-green-500 text-white font-semibold py-3 rounded-xl mt-8 transition-all active:scale-95 disabled:opacity-50"
        >
          {isLoading ? "Creando cuenta..." : "Registrarse"}
        </button>

        <p className="text-center text-zinc-500 text-sm mt-6">
          ¿Ya tienes cuenta?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Iniciar sesión
          </a>
        </p>
      </form>
    </div>
  );
}

export default Signup;
