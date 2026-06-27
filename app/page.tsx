import Image from "next/image";
import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const whatsapp = "https://wa.me/573188366991";

const categorias = [
  {
    nombre: "Perfumería",
    url: "/perfumeria",
    texto: "Fragancias originales.",
    icono: "🧴",
  },
  {
    nombre: "Maquillaje",
    url: "/maquillaje",
    texto: "Belleza y color.",
    icono: "💄",
  },
  {
    nombre: "Gafas",
    url: "/gafas",
    texto: "Accesorios modernos.",
    icono: "🕶️",
  },
  {
    nombre: "Sexshop",
    url: "/sexshop",
    texto: "Bienestar íntimo.",
    icono: "✨",
  },
];

function nombreCategoria(categoria: string) {
  const nombres: Record<string, string> = {
    perfumeria: "Perfumería",
    maquillaje: "Maquillaje",
    gafas: "Gafas",
    sexshop: "Sexshop",
  };

  return nombres[categoria] || categoria;
}

export default async function Home() {
  const { data: productos } = await supabase
    .from("productos")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(8);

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

            <a href="/perfumeria" className="transition hover:text-[#b88a18]">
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

            <a href="/contacto" className="transition hover:text-[#b88a18]">
              Contáctanos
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
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.35em] text-[#c9a227]">
              Tienda premium
            </p>

            <h2 className="mt-5 text-4xl font-black leading-tight md:text-6xl">
              Belleza, estilo y bienestar en un solo lugar.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-7 text-zinc-300">
              Explora productos seleccionados de perfumería, maquillaje, gafas y
              bienestar íntimo con atención personalizada.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#productos"
                className="rounded-full bg-[#c9a227] px-8 py-4 text-center text-lg font-black text-black shadow-lg transition hover:bg-white"
              >
                Ver productos
              </a>

              <a
                href="#categorias"
                className="rounded-full border-2 border-white px-8 py-4 text-center text-lg font-black text-white transition hover:bg-white hover:text-black"
              >
                Categorías
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="categorias" className="px-6 py-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[#b88a18]">
            Categorías
          </p>

          <h3 className="mt-2 text-3xl font-black md:text-4xl">
            Compra por categoría
          </h3>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.map((categoria) => (
              <a
                key={categoria.url}
                href={categoria.url}
                className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#c9a227] hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-3xl">
                  {categoria.icono}
                </div>

                <h4 className="mt-6 text-2xl font-black">
                  {categoria.nombre}
                </h4>

                <p className="mt-3 min-h-12 text-sm leading-6 text-zinc-500">
                  {categoria.texto}
                </p>

                <p className="mt-5 text-sm font-black">
                  Entrar al catálogo →
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="productos" className="bg-white px-6 py-14">
  <div className="mx-auto max-w-7xl">
    <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.35em] text-[#b88a18]">
          Novedades
        </p>

        <h3 className="mt-2 text-3xl font-black md:text-4xl">
          Últimos productos agregados
        </h3>
      </div>

      <a
        href="/perfumeria"
        className="rounded-full bg-black px-6 py-3 text-center text-sm font-black text-white transition hover:bg-[#c9a227] hover:text-black"
      >
        Ver catálogo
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
                  🛍️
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
                    Comprar
                  </a>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>

    {(!productos || productos.length === 0) && (
      <div className="rounded-[1.5rem] border border-dashed border-zinc-300 p-10 text-center text-zinc-500">
        Todavía no hay productos creados.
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

    <div className="flex gap-6 text-sm">
      <a href="/contacto" className="hover:text-[#c9a227]">
        Contáctanos
      </a>

      <a
        href="https://www.instagram.com/benditafragancia.perfumeria/"
        target="_blank"
        className="hover:text-[#c9a227]"
      >
        Instagram
      </a>

      <a
        href="https://www.facebook.com/profile.php?id=61577056212188"
        target="_blank"
        className="hover:text-[#c9a227]"
      >
        Facebook
      </a>
    </div>
  </div>

  <div className="mx-auto mt-8 max-w-7xl border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
    © 2026 Bendita Fragancia. Todos los derechos reservados.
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