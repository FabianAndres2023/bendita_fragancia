import { supabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const whatsapp = "https://wa.me/573188366991";

export default async function MaquillajePage() {
  const { data: productos } = await supabase
    .from("productos")
    .select("*")
    .eq("categoria", "maquillaje")
    .order("created_at", { ascending: false });

  return <CategoriaPage titulo="Maquillaje" emoji="💄" productos={productos || []} />;
}

function CategoriaPage({ titulo, emoji, productos }: any) {
  return (
    <main className="min-h-screen bg-white text-black">
      <Header />

      <section className="bg-black px-5 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#C9A227]">
            Bendita Fragancia
          </p>
          <h1 className="mt-3 text-5xl font-black">{titulo}</h1>
          <p className="mt-4 max-w-2xl text-zinc-300">
            Productos disponibles en nuestro catálogo.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {productos.map((producto: any) => (
            <article
              key={producto.id}
              className="overflow-hidden rounded-[1.5rem] border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-64 bg-zinc-100">
                {producto.imagenes?.[0] ? (
                  <img src={producto.imagenes[0]} alt={producto.nombre} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-5xl">{emoji}</div>
                )}
              </div>

              <div className="p-5">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C9A227]">
                  {producto.estado || "Disponible"}
                </p>
                <h2 className="mt-2 text-xl font-black">{producto.nombre}</h2>
                <p className="mt-2 text-sm text-zinc-500">
                  {producto.descripcion || "Producto disponible para consulta."}
                </p>
                <p className="mt-4 text-xl font-black">
                  ${Number(producto.precio || 0).toLocaleString("es-CO")}
                </p>

                {producto.estado === "Agotado" ? (
                  <button className="mt-4 w-full rounded-full bg-zinc-200 px-4 py-3 font-black text-zinc-500">
                    Agotado
                  </button>
                ) : (
                  <a
                    href={`${whatsapp}?text=Hola,%20quiero%20información%20sobre%20${encodeURIComponent(producto.nombre)}`}
                    target="_blank"
                    className="mt-4 block rounded-full bg-black px-4 py-3 text-center font-black text-white hover:bg-[#C9A227] hover:text-black"
                  >
                    Comprar por WhatsApp
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {productos.length === 0 && (
          <p className="rounded-3xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500">
            No hay productos disponibles en esta categoría.
          </p>
        )}
      </section>
    </main>
  );
}

function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white px-5 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="/" className="font-black uppercase tracking-[0.2em]">Bendita Fragancia</a>
        <nav className="hidden gap-5 text-sm font-bold md:flex">
          <a href="/perfumeria" className="hover:text-[#C9A227]">Perfumería</a>
          <a href="/maquillaje" className="hover:text-[#C9A227]">Maquillaje</a>
          <a href="/gafas" className="hover:text-[#C9A227]">Gafas</a>
          <a href="/sexshop" className="hover:text-[#C9A227]">Sexshop</a>
        </nav>
      </div>
    </header>
  );
}