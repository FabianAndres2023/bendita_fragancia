"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("benditafraganciatulua@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState("");

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMensaje("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password.trim(),
    });

    setLoading(false);

    if (error) {
      console.error("ERROR LOGIN:", error);
      setMensaje(error.message);
      return;
    }

    if (!data.session) {
      setMensaje("No se pudo iniciar sesión. Revisa el usuario en Supabase.");
      return;
    }

    router.push("/admin/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#050505] px-5 text-white">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 lg:grid-cols-2">
        <section className="hidden lg:block">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 shadow-2xl">
            <Image
              src="/logo-bendita.png"
              alt="Bendita Fragancia"
              width={120}
              height={120}
              className="rounded-full"
            />

            <p className="mt-10 text-sm font-bold uppercase tracking-[0.35em] text-[#C9A227]">
              Administración
            </p>

            <h1 className="mt-4 max-w-xl text-5xl font-black leading-tight">
              Gestiona tus productos de forma rápida y elegante.
            </h1>

            <p className="mt-5 max-w-lg text-zinc-400">
              Crea, edita, elimina productos y sube imágenes para actualizar la tienda.
            </p>
          </div>
        </section>

        <section className="rounded-[2rem] bg-white p-8 text-black shadow-2xl md:p-10">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-bendita.png"
              alt="Bendita Fragancia"
              width={58}
              height={58}
              className="rounded-full"
            />

            <div>
              <h2 className="text-xl font-black uppercase tracking-[0.18em]">
                Bendita Fragancia
              </h2>
              <p className="text-sm text-zinc-500">Panel administrador</p>
            </div>
          </div>

          <form onSubmit={login} className="mt-10 space-y-5">
            <div>
              <label className="text-sm font-bold text-zinc-700">
                Correo
              </label>
              <input
                type="email"
                className="mt-2 w-full rounded-2xl border border-zinc-200 bg-[#F8F8F8] px-5 py-4 outline-none transition focus:border-[#C9A227] focus:ring-4 focus:ring-[#C9A227]/10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm font-bold text-zinc-700">
                Contraseña
              </label>
              <input
                type="password"
                placeholder="Escribe la contraseña"
                className="mt-2 w-full rounded-2xl border border-zinc-200 bg-[#F8F8F8] px-5 py-4 outline-none transition focus:border-[#C9A227] focus:ring-4 focus:ring-[#C9A227]/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {mensaje && (
              <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-bold text-red-700">
                {mensaje}
              </div>
            )}

            <button
              disabled={loading}
              className="w-full rounded-2xl bg-black px-5 py-4 font-black text-white transition hover:bg-[#C9A227] hover:text-black disabled:opacity-60"
            >
              {loading ? "Ingresando..." : "Entrar al panel"}
            </button>
          </form>

          <a
            href="/"
            className="mt-6 block text-center text-sm font-bold text-zinc-500 hover:text-[#C9A227]"
          >
            ← Volver a la tienda
          </a>
        </section>
      </div>
    </main>
  );
}