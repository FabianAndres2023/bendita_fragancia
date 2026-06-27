import Image from "next/image";

const whatsapp = "https://wa.me/573188366991";
const instagram = "https://www.instagram.com/benditafragancia.perfumeria/";
const facebook = "https://www.facebook.com/profile.php?id=61577056212188";

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] text-black">
      <header className="sticky top-0 z-50 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-4">
            <Image
              src="/logo-bendita.png"
              alt="Bendita Fragancia"
              width={60}
              height={60}
              className="rounded-full"
            />

            <div>
              <h1 className="text-lg font-black uppercase tracking-[0.22em]">
                Bendita Fragancia
              </h1>
              <p className="text-sm text-zinc-500">Belleza & bienestar</p>
            </div>
          </a>

          <a
            href="/"
            className="rounded-full bg-black px-6 py-3 font-black text-white hover:bg-[#c9a227] hover:text-black"
          >
            Volver
          </a>
        </div>
      </header>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl rounded-[40px] bg-black p-8 text-white shadow-2xl md:p-14">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#c9a227]">
                Sobre nosotros
              </p>

              <h2 className="mt-6 text-5xl font-black leading-tight">
                Bendita Fragancia
              </h2>

              <p className="mt-8 text-lg leading-9 text-zinc-300">
                Descubre en{" "}
                <span className="font-semibold text-white">
                  Bendita Fragancia
                </span>{" "}
                una exclusiva selección de perfumes, maquillaje, gafas y
                productos de bienestar. Te ofrecemos calidad, elegancia y una
                atención personalizada para que encuentres el producto ideal al
                mejor precio.
              </p>

              <p className="mt-6 text-lg leading-9 text-zinc-300">
                Nuestro objetivo es brindar una experiencia de compra sencilla,
                segura y rápida, atendiendo cada cliente de manera personalizada
                mediante WhatsApp y nuestras redes sociales.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={whatsapp}
                  target="_blank"
                  className="flex items-center gap-3 rounded-full bg-[#25D366] px-7 py-4 font-black text-white transition hover:scale-105"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg text-[#25D366]">
                    ☎
                  </span>
                  WhatsApp
                </a>

                <a
                  href={instagram}
                  target="_blank"
                  className="flex items-center gap-3 rounded-full bg-[#E1306C] px-7 py-4 font-black text-white transition hover:scale-105"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg text-[#E1306C]">
                    ◎
                  </span>
                  Instagram
                </a>

                <a
                  href={facebook}
                  target="_blank"
                  className="flex items-center gap-3 rounded-full bg-[#1877F2] px-7 py-4 font-black text-white transition hover:scale-105"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-lg text-[#1877F2]">
                    f
                  </span>
                  Facebook
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="rounded-[40px] bg-white p-10 shadow-xl">
                <Image
                  src="/logo-bendita.png"
                  alt="Bendita Fragancia"
                  width={320}
                  height={320}
                  className="rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <a
            href={instagram}
            target="_blank"
            className="group rounded-[30px] bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E1306C] text-3xl font-black text-white">
              ◎
            </div>

            <h3 className="mt-6 text-2xl font-black">Instagram</h3>

            <p className="mt-4 text-zinc-500">
              Síguenos para conocer nuevos productos, promociones y novedades.
            </p>

            <p className="mt-6 font-black text-[#E1306C]">
              Ir a Instagram →
            </p>
          </a>

          <a
            href={facebook}
            target="_blank"
            className="group rounded-[30px] bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1877F2] text-4xl font-black text-white">
              f
            </div>

            <h3 className="mt-6 text-2xl font-black">Facebook</h3>

            <p className="mt-4 text-zinc-500">
              Visita nuestra comunidad y mantente informado.
            </p>

            <p className="mt-6 font-black text-[#1877F2]">
              Ir a Facebook →
            </p>
          </a>

          <a
            href={whatsapp}
            target="_blank"
            className="group rounded-[30px] bg-white p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-3xl font-black text-white">
              ☎
            </div>

            <h3 className="mt-6 text-2xl font-black">WhatsApp</h3>

            <p className="mt-4 text-zinc-500">
              Atención personalizada y asesoría inmediata.
            </p>

            <p className="mt-6 font-black text-[#25D366]">
              Escribir por WhatsApp →
            </p>
          </a>
        </div>
      </section>
    </main>
  );
}