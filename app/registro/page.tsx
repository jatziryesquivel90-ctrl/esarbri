
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function RegistroPage() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [negocio, setNegocio] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function registrarCliente(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensaje("");
    setCargando(true);

    const { error } = await supabase.auth.signUp({
      email: correo,
      password,
      options: {
        emailRedirectTo: "https://esarbri.vercel.app",
        data: {
          full_name: nombre,
          phone: telefono,
          business_name: negocio,
        },
      },
    });

    setCargando(false);

    if (error) {
      setMensaje(error.message);
      return;
    }

    setMensaje("¡Registro realizado! Revisa tu correo para confirmar tu cuenta.");
  }

  const inputStyle =
    "w-full rounded-xl border-2 border-[#B7CDB9] bg-[#F7FAF5] px-4 py-3 text-[#174D2C] placeholder:text-gray-400 outline-none transition focus:border-[#174D2C] focus:bg-white focus:ring-2 focus:ring-[#A3E635]/40";

  const labelStyle =
    "mb-2 block text-sm font-bold text-[#174D2C]";

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#EAF5E5] via-[#F7FAF5] to-[#DCECCF] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-[#D5E5D1] bg-white shadow-2xl">

        <div className="bg-[#174D2C] px-8 py-9 text-center">
          <h1 className="text-4xl font-extrabold tracking-wide text-white">
            ESARBRI<span className="text-[#A3E635]">.</span>
          </h1>
          <p className="mt-3 text-sm font-medium text-green-100">
            Innovación para el campo.
          </p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#A3E635]" />
        </div>

        <div className="px-7 py-8 sm:px-10">
          <h2 className="text-center text-2xl font-bold text-[#174D2C]">
            Crear una cuenta
          </h2>
          <p className="mb-8 mt-2 text-center text-sm text-gray-500">
            Regístrate para conocer nuestros productos y realizar tus pedidos.
          </p>

          <form onSubmit={registrarCliente} className="space-y-5">

            <div>
              <label className={labelStyle}>Nombre completo *</label>
              <input
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={inputStyle}
                placeholder="Escribe tu nombre completo"
              />
            </div>

            <div>
              <label className={labelStyle}>Teléfono *</label>
              <input
                required
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className={inputStyle}
                placeholder="Tu número de teléfono"
              />
            </div>

            <div>
              <label className={labelStyle}>Rancho o empresa</label>
              <input
                value={negocio}
                onChange={(e) => setNegocio(e.target.value)}
                className={inputStyle}
                placeholder="Nombre de tu rancho o empresa"
              />
            </div>

            <div>
              <label className={labelStyle}>Correo electrónico *</label>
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
              <label className={labelStyle}>Contraseña *</label>
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputStyle}
                placeholder="Mínimo 6 caracteres"
              />
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="w-full rounded-xl bg-[#174D2C] py-4 font-bold text-white shadow-md transition hover:bg-[#A3E635] hover:text-[#174D2C] disabled:opacity-50"
            >
              {cargando ? "Registrando..." : "CREAR MI CUENTA"}
            </button>

            {mensaje && (
              <p className="rounded-xl border border-[#B7D7A8] bg-[#EAF5E5] p-4 text-center text-sm font-medium text-[#174D2C]">
                {mensaje}
              </p>
            )}
          </form>
        </div>

        <div className="bg-[#F1F7ED] px-6 py-4 text-center text-xs text-[#52735A]">
          ESARBRI · Innovación para el campo.
        </div>
      </div>
    </main>
  );
}
