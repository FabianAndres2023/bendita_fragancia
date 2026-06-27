import Image from "next/image";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const whatsapp = "https://wa.me/573188366991";

function nombreCategoria(categoria: string) {
  const nombres: Record<string, string> = {
    perfumeria: "Perfumería",
    maquillaje: "Maquillaje",
    gafas: "Gafas",
    sexshop: "Sexshop",
  };

  return nombres[categoria] || categoria;
}

export default async function PerfumeriaPage() {
  const { data: productos } = await supabase
    .from("productos")
    .select("*")
    .eq("categoria", "perfumeria")
    .order("created_at", { ascending: false });

  return (
    <main className="min-h-screen bg-[#f7f4ef] text-black">
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-4">
            <Image
              src="/logo-bendita.png"
              alt="Bendita Fragancia"
              width={58}
              height={58}
              className="rounded-full"
              priority
            />

            <div className="leading-tight">
              <h1 className="text-lg font-black uppercase tracking-[0.22em]">
                Bendita Fragancia
              </h1>
              <p className="mt-1 text-sm text-zinc-500">
                Belleza & bienestar
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-10 text-sm font-bold text-zinc-700 md:flex">
            <a href="/" className="transition hover:text-[#b88a18]">
              Inicio
            </a>
            <a href="/perfumeria" className="text-[#b88a18]">
              Perfumería
            </a>
            <a href="/maquillaje" className="transition hover:text-[#b88a18]">
              Maquillaje
            </a>
            <a href="/gafas" className="transition hover:text-[#b88a18]">
              Gafas
            </a>
            <a href="/sexshop" className="transition hover:text-[#b88a18]">
              Sexshop
            </a>
          </nav>

          <a
            href={whatsapp}
            target="_blank"
            className="rounded-full bg-black px-7 py-3 text-sm font-black text-white transition hover:bg-[#c9a227] hover:text-black"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-black p-8 text-white shadow-xl md:p-14">
          <a
            href="/"
            className="inline-flex rounded-full border border-white/20 px-5 py-2 text-sm font-black text-white transition hover:border-[#c9a227] hover:text-[#c9a227]"
          >
            ← Volver al inicio
          </a>

          <p className="mt-8 text-xs font-black uppercase tracking-[0.35em] text-[#c9a227]">
            Categoría
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
            Perfumería
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300">
            Encuentra fragancias seleccionadas para cada ocasión. Consulta
            disponibilidad y compra fácilmente por WhatsApp.
          </p>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#b88a18]">
                Catálogo
              </p>
              <h3 className="mt-2 text-3xl font-black md:text-4xl">
                Productos de perfumería
              </h3>
            </div>

            <a
              href="/"
              className="rounded-full bg-black px-6 py-3 text-center text-sm font-black text-white transition hover:bg-[#c9a227] hover:text-black"
            >
              Volver a la página principal
            </a>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(productos || []).map((producto: any) => {
              const agotado = producto.estado === "Agotado";

              return (
                <article
                  key={producto.id}
                  className="flex min-h-[520px] flex-col overflow-hidden rounded-[1.5rem] border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-64 shrink-0 bg-[#f3f3f3]">
                    {producto.imagenes?.[0] ? (
                      <img
                        src={producto.imagenes[0]}
                        alt={producto.nombre}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-5xl">
                        🧴
                      </div>
                    )}

                    <span
                      className={`absolute left-4 top-4 rounded-full px-4 py-2 text-xs font-black ${
                        agotado
                          ? "bg-red-600 text-white"
                          : "bg-[#c9a227] text-black"
                      }`}
                    >
                      {producto.estado || "Disponible"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-black uppercase tracking-[0.22em] text-[#b88a18]">
                      {nombreCategoria(producto.categoria)}
                    </p>

                    <h4 className="mt-3 line-clamp-2 text-xl font-black leading-tight">
                      {producto.nombre}
                    </h4>

                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-zinc-500">
                      {producto.descripcion ||
                        "Producto disponible para consulta."}
                    </p>

                    <div className="mt-auto pt-5">
                      <p className="text-2xl font-black">
                        ${Number(producto.precio || 0).toLocaleString("es-CO")}
                      </p>

                      {agotado ? (
                        <button className="mt-5 w-full rounded-full bg-zinc-200 px-5 py-3 font-black text-zinc-500">
                          Agotado
                        </button>
                      ) : (
                        <a
                          href={`${whatsapp}?text=Hola,%20quiero%20información%20sobre%20${encodeURIComponent(
                            producto.nombre
                          )}`}
                          target="_blank"
                          className="mt-5 block rounded-full bg-black px-5 py-3 text-center font-black text-white transition hover:bg-[#c9a227] hover:text-black"
                        >
                          Comprar por WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {(!productos || productos.length === 0) && (
            <div className="rounded-[1.5rem] border border-dashed border-zinc-300 bg-white p-10 text-center text-zinc-500">
              No hay productos disponibles en esta categoría.
            </div>
          )}
        </div>
      </section>

      <footer className="bg-black px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <Image
              src="/logo-bendita.png"
              alt="Bendita Fragancia"
              width={54}
              height={54}
              className="rounded-full"
            />

            <div>
              <p className="font-black uppercase tracking-[0.22em] text-[#c9a227]">
                Bendita Fragancia
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                Perfumería · Maquillaje · Gafas · Sexshop
              </p>
            </div>
          </div>

          <p className="text-sm text-zinc-500">
            © 2026 Bendita Fragancia. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      <a
        href={whatsapp}
        target="_blank"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#25D366] px-6 py-4 text-sm font-black text-white shadow-2xl transition hover:scale-105"
      >
        WhatsApp
      </a>
    </main>
  );
}