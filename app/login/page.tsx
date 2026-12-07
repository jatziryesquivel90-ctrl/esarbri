
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function iniciarSesion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensaje("");
    setCargando(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: correo,
      password,
    });

    setCargando(false);

    if (error) {
      setMensaje("Correo o contraseña incorrectos. Verifica tus datos.");
      return;
    }

    window.location.href = "/";
  }

  const inputStyle =
    "w-full rounded-xl border-2 border-[#B7CDB9] bg-[#F7FAF5] px-4 py-3 text-[#174D2C] placeholder:text-gray-400 outline-none transition focus:border-[#174D2C] focus:bg-white focus:ring-2 focus:ring-[#A3E635]/40";

  const labelStyle = "mb-2 block text-sm font-bold text-[#174D2C]";

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#EAF5E5] via-[#F7FAF5] to-[#DCECCF] px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#D5E5D1] bg-white shadow-2xl">

        <div className="bg-[#174D2C] px-8 py-9 text-center">
          <h1 className="text-4xl font-extrabold tracking-wide text-white">
            ESARBRI<span className="text-[#A3E635]">.</span>
          </h1>
          <p className="mt-3 text-sm font-medium text-green-100">
            Innovación para el campo.
          </p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#A3E635]" />
        </div>

        <div className="px-7 py-9 sm:px-10">
          <h2 className="text-center text-2xl font-bold text-[#174D2C]">
            Bienvenido de nuevo
          </h2>

          <p className="mb-8 mt-2 text-center text-sm text-gray-500">
            Inicia sesión para acceder a tu cuenta.
          </p>

          <form onSubmit={iniciarSesion} className="space-y-5">
            <div>
              <label className={labelStyle}>Correo electrónico</label>
              <input
                required
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className={inputStyle}
                placeholder="correo@ejemplo.com"
              />
            </div>

            <div>
              <label className={labelStyle}>Contraseña</label>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputStyle}
                placeholder="Escribe tu contraseña"
              />
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="w-full rounded-xl bg-[#174D2C] py-4 font-bold text-white shadow-md transition hover:bg-[#A3E635] hover:text-[#174D2C] disabled:opacity-50"
            >
              {cargando ? "Ingresando..." : "INICIAR SESIÓN"}
            </button>

            {mensaje && (
              <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-700">
                {mensaje}
              </p>
            )}
          </form>

          <p className="mt-7 text-center text-sm text-gray-600">
            ¿Todavía no tienes cuenta?{" "}
            <a
              href="/registro"
              className="font-bold text-[#174D2C] underline decoration-[#A3E635] decoration-2 underline-offset-4"
            >
              Regístrate aquí
            </a>
          </p>
        </div>

        <div className="bg-[#F1F7ED] px-6 py-4 text-center text-xs text-[#52735A]">
          ESARBRI · Innovación para el campo.
        </div>
      </div>
    </main>
  );
}
