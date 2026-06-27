"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Producto = {
  id: string;
  nombre: string;
  precio: number | null;
  descripcion: string | null;
  categoria: string | null;
  estado: string | null;
  imagenes: string[] | null;
};

const categorias = [
  { label: "Perfumería", value: "perfumeria" },
  { label: "Maquillaje", value: "maquillaje" },
  { label: "Gafas", value: "gafas" },
  { label: "Sexshop", value: "sexshop" },
];

function formatearPrecio(valor: string) {
  const soloNumeros = valor.replace(/\D/g, "");
  if (!soloNumeros) return "";
  return Number(soloNumeros).toLocaleString("es-CO");
}

function limpiarPrecio(valor: string) {
  return valor.replace(/\D/g, "");
}

function nombreCategoria(categoria: string | null) {
  const encontrada = categorias.find((cat) => cat.value === categoria);
  return encontrada ? encontrada.label : "Sin categoría";
}

export default function DashboardPage() {
  const router = useRouter();

  const [productos, setProductos] = useState<Producto[]>([]);
  const [editandoId, setEditandoId] = useState<string | null>(null);

  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("perfumeria");
  const [precio, setPrecio] = useState("");
  const [estado, setEstado] = useState("Disponible");
  const [descripcion, setDescripcion] = useState("");
  const [imagenes, setImagenes] = useState<string[]>([]);

  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    verificarSesion();
    cargarProductos();
  }, []);

  async function verificarSesion() {
    const { data } = await supabase.auth.getSession();
    if (!data.session) router.push("/admin/login");
  }

  async function cargarProductos() {
    const { data, error } = await supabase
      .from("productos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMensaje(error.message);
      return;
    }

    setProductos(data || []);
  }

  async function subirImagenes(files: FileList | null) {
    if (!files) return;

    setCargando(true);
    setMensaje("");

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    try {
      const urls: string[] = [];

      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", uploadPreset || "");

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error?.message || "Error al subir imagen");
        }

        urls.push(data.secure_url);
      }

      setImagenes((prev) => [...prev, ...urls]);
    } catch (error) {
      setMensaje(
        error instanceof Error ? error.message : "Error subiendo imagen"
      );
    }

    setCargando(false);
  }

  async function guardarProducto(e: React.FormEvent) {
    e.preventDefault();
    setCargando(true);
    setMensaje("");

    const producto = {
      nombre,
      categoria,
      precio: precio ? Number(limpiarPrecio(precio)) : 0,
      estado,
      descripcion,
      imagenes,
      updated_at: new Date().toISOString(),
    };

    if (editandoId) {
      const { error } = await supabase
        .from("productos")
        .update(producto)
        .eq("id", editandoId);

      if (error) {
        setMensaje(error.message);
        setCargando(false);
        return;
      }

      setMensaje("Producto actualizado correctamente.");
    } else {
      const { error } = await supabase.from("productos").insert(producto);

      if (error) {
        setMensaje(error.message);
        setCargando(false);
        return;
      }

      setMensaje("Producto creado correctamente.");
    }

    limpiarFormulario();
    await cargarProductos();
    setCargando(false);
  }

  function editarProducto(producto: Producto) {
    setEditandoId(producto.id);
    setNombre(producto.nombre || "");
    setCategoria(producto.categoria || "perfumeria");
    setPrecio(producto.precio ? formatearPrecio(String(producto.precio)) : "");
    setEstado(producto.estado || "Disponible");
    setDescripcion(producto.descripcion || "");
    setImagenes(producto.imagenes || []);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function eliminarProducto(id: string) {
    const confirmar = confirm("¿Seguro que deseas eliminar este producto?");
    if (!confirmar) return;

    setCargando(true);
    setMensaje("");

    const { error } = await supabase.from("productos").delete().eq("id", id);

    if (error) {
      setMensaje(error.message);
      setCargando(false);
      return;
    }

    setMensaje("Producto eliminado correctamente.");
    await cargarProductos();
    setCargando(false);
  }

  function quitarImagen(url: string) {
    setImagenes(imagenes.filter((img) => img !== url));
  }

  function limpiarFormulario() {
    setEditandoId(null);
    setNombre("");
    setCategoria("perfumeria");
    setPrecio("");
    setEstado("Disponible");
    setDescripcion("");
    setImagenes([]);
  }

  async function cerrarSesion() {
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const productosPorCategoria = useMemo(() => {
    return categorias.map((cat) => ({
      ...cat,
      productos: productosFiltrados.filter((p) => p.categoria === cat.value),
    }));
  }, [productosFiltrados]);

  return (
    <main className="min-h-screen bg-[#f4f4f5] text-black">
      <header className="bg-black px-6 py-6 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.35em] text-[#C9A227]">
              Bendita Fragancia
            </p>
            <h1 className="mt-1 text-3xl font-black">Panel administrador</h1>
          </div>

          <button
            onClick={cerrarSesion}
            className="rounded-full bg-white px-5 py-2 text-sm font-black text-black hover:bg-[#C9A227]"
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[420px_1fr]">
        <form
          onSubmit={guardarProducto}
          className="rounded-[2rem] bg-white p-6 shadow-sm"
        >
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#C9A227]">
            {editandoId ? "Editar" : "Crear"}
          </p>

          <h2 className="mt-1 text-2xl font-black">
            {editandoId ? "Editar producto" : "Nuevo producto"}
          </h2>

          {mensaje && (
            <div className="mt-5 rounded-2xl bg-zinc-100 px-4 py-3 text-sm font-bold text-zinc-700">
              {mensaje}
            </div>
          )}

          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre del producto"
            className="mt-6 w-full rounded-2xl border border-zinc-200 bg-[#f8f8f8] px-5 py-4 outline-none focus:border-[#C9A227]"
            required
          />

          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            className="mt-4 w-full rounded-2xl border border-zinc-200 bg-[#f8f8f8] px-5 py-4 outline-none focus:border-[#C9A227]"
          >
            {categorias.map((cat) => (
              <option key={cat.value} value={cat.value}>
                {cat.label}
              </option>
            ))}
          </select>

          <div className="mt-4">
            <input
              value={precio}
              onChange={(e) => setPrecio(formatearPrecio(e.target.value))}
              inputMode="numeric"
              placeholder="Precio"
              className="w-full rounded-2xl border border-zinc-200 bg-[#f8f8f8] px-5 py-4 outline-none focus:border-[#C9A227]"
            />

            <p className="mt-2 text-sm font-semibold text-zinc-500">
              Vista previa:{" "}
              <span className="font-black text-black">
                ${precio || "0"}
              </span>
            </p>
          </div>

          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            className="mt-4 w-full rounded-2xl border border-zinc-200 bg-[#f8f8f8] px-5 py-4 outline-none focus:border-[#C9A227]"
          >
            <option value="Disponible">Disponible</option>
            <option value="Agotado">Agotado</option>
          </select>

          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Descripción"
            className="mt-4 min-h-32 w-full rounded-2xl border border-zinc-200 bg-[#f8f8f8] px-5 py-4 outline-none focus:border-[#C9A227]"
          />

          <label className="mt-4 block cursor-pointer rounded-2xl border-2 border-dashed border-zinc-300 bg-[#fafafa] p-6 text-center hover:border-[#C9A227]">
            <span className="font-black">Subir imágenes</span>
            <p className="mt-1 text-sm text-zinc-500">
              Selecciona una o varias fotos
            </p>
            <input
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => subirImagenes(e.target.files)}
            />
          </label>

          {imagenes.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-3">
              {imagenes.map((img) => (
                <div
                  key={img}
                  className="relative h-24 overflow-hidden rounded-2xl bg-zinc-100"
                >
                  <img
                    src={img}
                    alt="Producto"
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => quitarImagen(img)}
                    className="absolute right-1 top-1 rounded-full bg-black px-2 py-1 text-xs font-black text-white"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          )}

          <button
            disabled={cargando}
            className="mt-6 w-full rounded-2xl bg-black px-5 py-4 font-black text-white hover:bg-[#C9A227] hover:text-black disabled:opacity-60"
          >
            {cargando
              ? "Procesando..."
              : editandoId
              ? "Actualizar producto"
              : "Crear producto"}
          </button>

          {editandoId && (
            <button
              type="button"
              onClick={limpiarFormulario}
              className="mt-3 w-full rounded-2xl border border-zinc-200 px-5 py-4 font-black hover:border-[#C9A227]"
            >
              Cancelar edición
            </button>
          )}
        </form>

        <section className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <p className="text-sm text-zinc-500">Total productos</p>
              <h3 className="mt-2 text-4xl font-black">{productos.length}</h3>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <p className="text-sm text-zinc-500">Disponibles</p>
              <h3 className="mt-2 text-4xl font-black text-green-600">
                {productos.filter((p) => p.estado !== "Agotado").length}
              </h3>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-sm">
              <p className="text-sm text-zinc-500">Agotados</p>
              <h3 className="mt-2 text-4xl font-black text-red-600">
                {productos.filter((p) => p.estado === "Agotado").length}
              </h3>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black">Productos por categoría</h2>
                <p className="text-sm text-zinc-500">
                  Los productos creados aparecen separados automáticamente según
                  la categoría seleccionada.
                </p>
              </div>

              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar producto..."
                className="rounded-full border border-zinc-200 bg-[#f8f8f8] px-5 py-3 outline-none focus:border-[#C9A227]"
              />
            </div>

            <div className="space-y-8">
              {productosPorCategoria.map((grupo) => (
                <div key={grupo.value}>
                  <div className="mb-4 flex items-center justify-between rounded-2xl bg-black px-5 py-4 text-white">
                    <h3 className="text-lg font-black">{grupo.label}</h3>
                    <span className="rounded-full bg-[#C9A227] px-4 py-1 text-sm font-black text-black">
                      {grupo.productos.length} productos
                    </span>
                  </div>

                  <div className="space-y-4">
                    {grupo.productos.map((producto) => (
                      <article
                        key={producto.id}
                        className="grid gap-4 rounded-3xl border border-zinc-200 p-4 transition hover:border-[#C9A227] md:grid-cols-[100px_1fr_auto]"
                      >
                        <div className="h-28 overflow-hidden rounded-2xl bg-zinc-100">
                          {producto.imagenes && producto.imagenes.length > 0 ? (
                            <img
                              src={producto.imagenes[0]}
                              alt={producto.nombre}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-4xl">
                              🛍️
                            </div>
                          )}
                        </div>

                        <div>
                          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#C9A227]">
                            {nombreCategoria(producto.categoria)}
                          </p>
                          <h3 className="mt-1 text-xl font-black">
                            {producto.nombre}
                          </h3>
                          <p className="mt-1 text-sm text-zinc-500">
                            {producto.descripcion || "Sin descripción"}
                          </p>
                          <p className="mt-2 text-lg font-black">
                            $
                            {Number(producto.precio || 0).toLocaleString(
                              "es-CO"
                            )}
                          </p>
                          <span
                            className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-black ${
                              producto.estado === "Agotado"
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {producto.estado || "Disponible"}
                          </span>
                        </div>

                        <div className="flex gap-2 md:flex-col md:justify-center">
                          <button
                            type="button"
                            onClick={() => editarProducto(producto)}
                            className="rounded-full bg-black px-5 py-2 text-sm font-black text-white hover:bg-[#C9A227] hover:text-black"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() => eliminarProducto(producto.id)}
                            className="rounded-full border border-red-200 px-5 py-2 text-sm font-black text-red-600 hover:bg-red-600 hover:text-white"
                          >
                            Eliminar
                          </button>
                        </div>
                      </article>
                    ))}

                    {grupo.productos.length === 0 && (
                      <div className="rounded-3xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
                        No hay productos en {grupo.label}.
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}