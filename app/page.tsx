import Image from "next/image";

const whatsapp = "https://wa.me/573188366991";

const categorias = [
  {
    nombre: "Perfumería",
    url: "/perfumeria",
    descripcion: "Fragancias para mujer, hombre y unisex.",
    emoji: "🧴",
  },
  {
    nombre: "Maquillaje",
    url: "/maquillaje",
    descripcion: "Productos de belleza y color.",
    emoji: "💄",
  },
  {
    nombre: "Gafas",
    url: "/gafas",
    descripcion: "Gafas modernas para tu estilo.",
    emoji: "🕶️",
  },
  {
    nombre: "Sexshop",
    url: "/sexshop",
    descripcion: "Bienestar íntimo y cuidado personal.",
    emoji: "✨",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/logo-bendita.png"
              alt="Bendita Fragancia"
              width={44}
              height={44}
              className="rounded-full"
            />
            <div>
              <h1 className="text-sm font-black uppercase tracking-[0.2em]">
                Bendita Fragancia
              </h1>
              <p className="text-xs text-zinc-500">Belleza & bienestar</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-zinc-700 md:flex">
            {categorias.map((categoria) => (
              <a key={categoria.url} href={categoria.url} className="hover:text-[#C9A227]">
                {categoria.nombre}
              </a>
            ))}
            <a href="#contacto" className="hover:text-[#C9A227]">Contacto</a>
          </nav>
        </div>
      </header>

      <section className="bg-[#FAFAFA]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#C9A227]">
              Tienda premium
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Belleza, estilo y bienestar en un solo lugar.
            </h2>

            <p className="mt-5 max-w-lg text-base leading-7 text-zinc-600">
              Explora nuestras categorías y encuentra productos seleccionados para ti.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#categorias"
                className="rounded-full bg-black px-7 py-3 text-center text-sm font-bold text-white transition hover:bg-[#C9A227] hover:text-black"
              >
                Ver categorías
              </a>
              <a
                href={whatsapp}
                target="_blank"
                className="rounded-full border border-zinc-300 px-7 py-3 text-center text-sm font-bold transition hover:border-[#C9A227] hover:text-[#C9A227]"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-black p-8 text-white shadow-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#C9A227]">
              Bendita Fragancia
            </p>
            <h3 className="mt-4 text-3xl font-black">
              Selecciona una categoría y descubre el catálogo.
            </h3>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {categorias.map((categoria) => (
                <a
                  key={categoria.url}
                  href={categoria.url}
                  className="rounded-2xl border border-white/10 bg-white/10 p-5 transition hover:border-[#C9A227] hover:bg-[#C9A227] hover:text-black"
                >
                  <div className="text-3xl">{categoria.emoji}</div>
                  <h4 className="mt-3 font-black">{categoria.nombre}</h4>
                  <p className="mt-1 text-xs opacity-80">Ver productos</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="categorias" className="bg-white px-5 py-14">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#C9A227]">
            Categorías
          </p>
          <h3 className="mt-2 text-3xl font-black">Compra por categoría</h3>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categorias.map((categoria) => (
              <a
                key={categoria.url}
                href={categoria.url}
                className="group rounded-[1.5rem] border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-[#C9A227] hover:shadow-xl"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-black text-3xl">
                  {categoria.emoji}
                </div>
                <h4 className="text-xl font-black group-hover:text-[#C9A227]">
                  {categoria.nombre}
                </h4>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {categoria.descripcion}
                </p>
                <p className="mt-5 text-sm font-bold">Entrar al catálogo →</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <a
        href={whatsapp}
        target="_blank"
        className="fixed bottom-6 right-6 z-50 rounded-full bg-[#25D366] px-6 py-4 text-sm font-black text-white shadow-2xl transition hover:scale-105"
      >
        WhatsApp
      </a>

      <footer id="contacto" className="bg-black px-5 py-12 text-white">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xl font-black uppercase tracking-[0.2em] text-[#C9A227]">
            Bendita Fragancia
          </p>
          <p className="mt-3 text-zinc-400">
            Perfumería · Maquillaje · Gafas · Sexshop
          </p>
        </div>
      </footer>
    </main>
  );
}