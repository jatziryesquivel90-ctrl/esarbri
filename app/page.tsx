"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cart, setCart] = useState<any[]>([]);
  const whatsappNumber = "524721791265";
  const [customerName, setCustomerName] = useState("");
const [customerBusiness, setCustomerBusiness] = useState("");
const [customerLocation, setCustomerLocation] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [customerComments, setCustomerComments] = useState("");
  const sendWhatsAppOrder = () => {
  if (!customerName.trim() || !customerLocation.trim() || !customerPhone.trim()) {
    alert("Por favor completa tu nombre, ubicación y teléfono.");
    return;
  }

  const message = `
Hola, quiero realizar el siguiente pedido a ESARBRI.

DATOS DEL CLIENTE:
Nombre: ${customerName}
Rancho o empresa: ${customerBusiness || "No especificado"}
Ubicación: ${customerLocation}
Teléfono: ${customerPhone}
Comentarios: ${customerComments || "Sin comentarios"}

PRODUCTOS:
${cart
  .map(
    (item) =>
      `• ${item.name} - ${item.volume} litros x ${item.quantity} = $${(
        item.price * item.quantity
      ).toLocaleString("es-MX")} MXN`
  )
  .join("\n")}

Total: $${cart
    .reduce((total, item) => total + item.price * item.quantity, 0)
    .toLocaleString("es-MX")} MXN

Quedo pendiente de la confirmación. ¡Gracias!
`;

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
};

  const addToCart = (product: any, presentation: any) => {
  setCart((currentCart) => {
    const existingItem = currentCart.find(
      (item) =>
        item.name === product.name &&
        item.volume === presentation.volume
    );

    if (existingItem) {
      return currentCart.map((item) =>
        item.name === product.name &&
        item.volume === presentation.volume
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [
      ...currentCart,
      {
        name: product.name,
        volume: presentation.volume,
        price: Number(presentation.price_mxn),
        quantity: 1,
      },
    ];
  });
};


  useEffect(() => {
    async function getProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("name, presentations(volume, price_mxn)");

      if (error) {
        console.error("Error al cargar productos:", error);
        setError("No se pudieron cargar los productos.");
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    }

    getProducts();
  }, []);


const getProductAssets = (name: string) => {
  const key = name.toUpperCase().replace(/[^A-Z0-9]/g, "");

  if (key.includes("RQDILAND1")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/RQDILAND-1.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20RQDILAND1.pdf",
  };

  if (key.includes("RQDILAND2")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/RQDILAND-2.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20RQDILAND2.pdf",
  };

  if (key.includes("RQDILAND3")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/RQDILAND-3.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20RQDILAND3.pdf",
  };

  if (key.includes("KAMIFUL")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/KAMI-FUL.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20KAMI%20FUL-1.pdf",
  };

  if (key.includes("LAXMIN")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/LAXMIN.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20LAXMIN.pdf",
  };

  if (key.includes("RADILAN")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/RADILAN.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20RADILAN.pdf",
  };

  if (key.includes("MIKELE") || key.includes("MIKEL")) return {
    image: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/imagenes/MIKELE.jpeg",
    ficha: "https://qputztaeykcchqwqmzvh.supabase.co/storage/v1/object/public/fichas-tecnicas/RUVIDIO%20MIKELE.pdf",
  };

  return { image: "", ficha: "" };
};

  return (
    <main className="min-h-screen bg-[#FAF8F1] text-[#183D2B]">
      <header className="absolute top-0 left-0 z-20 w-full bg-[#174D2C]/40 text-white backdrop-blur-sm">
       <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
         <a href="#" className="text-3xl font-extrabold tracking-tight">
           ESARBRI<span className="text-[#A3E635]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#" className="text-[#A3E635]]">Inicio</a>
            <a href="#productos" className="hover:text-[#A3E635]]">Productos</a>
            <a href="#nosotros" className="hover:text-[#A3E635]]">Nosotros</a>
            <a href="#contacto" className="hover:text-[#A3E635]]">Contacto</a>
          </div>

          <a href="#productos" className="rounded-full bg-[#A3E635] px-5 py-2.5 font-bold text-[#183D2B] hover:bg-white">
            Explorar
          </a>
        </nav>
      </header>
      <section
  className="relative min-h-[720px] flex items-center overflow-hidden px-6 py-20 text-white"
  style={{
    backgroundImage: "linear-gradient(90deg, rgba(10,35,20,0.78) 0%, rgba(10,35,20,0.35) 55%, rgba(10,35,20,0.05) 100%), url('/portada-esarbri.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>

        <div className="mx-auto max-w-7xl">

     
<h1 className="mt-8 max-w-3xl text-5xl font-black leading-tight md:text-7xl">
  Cultivamos ideas,
  <span className="block text-[#A3E635]">
    impulsamos el futuro.
  </span>
</h1>



          <p className="mt-6 max-w-xl text-lg leading-8 text-green-100">
           Soluciones agrícolas que acompañan cada etapa del crecimiento de tus cultivos.
          </p>

          <a href="#productos" className="mt-9 inline-block rounded-full bg-[#A3E635] px-8 py-4 font-bold text-[#183D2B] hover:bg-white">
            Explorar productos →
          </a>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-3">
        {[
          ["🌿", "Soluciones agrícolas", "Productos para distintas necesidades de los cultivos."],
          ["📋", "Información técnica", "Consulta fichas técnicas y recomendaciones de uso."],
          ["🛒", "Compra sencilla", "Conoce precios y realiza tus pedidos desde nuestra tienda."],
        ].map(([icon, title, description]) => (
          <article key={title} className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm">
            <span className="text-4xl">{icon}</span>
            <h2 className="mt-5 text-xl font-bold">{title}</h2>
            <p className="mt-3 leading-7 text-gray-600">{description}</p>
          </article>
        ))}
      </section>

      <section id="productos" className="bg-[#E8DFC9] px-6 py-20">
        {loading && (
  <p className="mt-8 text-center">Cargando productos...</p>
)}

{error && (
  <p className="mt-8 text-center text-red-600">{error}</p>
)}

        <div className="mx-auto max-w-7xl">
          <span className="font-bold uppercase tracking-widest text-green-700">
            Nuestro catálogo
          </span>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Soluciones para tus cultivos
          </h2>
          <p className="mt-3 text-gray-600">
            Explora nuestras categorías de productos agrícolas.
          </p>

          
<div className="mt-10 grid gap-6 md:grid-cols-3">
 
{products.map((product) => {
  const assets = getProductAssets(product.name);

  return (
    <article
      key={product.name}
      className="group overflow-hidden rounded-3xl border border-green-100 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      {assets.image && (
        <div className="flex h-72 items-center justify-center bg-[#F7FAF5] p-5">
          <img
            src={assets.image}
            alt={product.name}
            className="h-full w-full object-contain"
          />
        </div>
      )}

      <div className="p-7">
        <h3 className="text-xl font-bold">{product.name}</h3>

        <div className="mt-5 space-y-4">
          {product.presentations?.map(
            (presentation: any, index: number) => (
              <div key={index} className="rounded-xl bg-[#EAF5E5] p-4">
                <p className="text-sm text-gray-600">
                  Presentación: {presentation.volume} litros
                </p>

                <p className="mt-2 text-3xl font-extrabold tracking-tight text-[#174D2C]">
                  {Number(presentation.price_mxn).toLocaleString("es-MX", {
                    style: "currency",
                    currency: "MXN",
                  })}
                </p>

                <button
                  onClick={() => addToCart(product, presentation)}
                 className="mt-4 w-full rounded-full bg-[#174D2C] px-5 py-3.5 font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-[#A3E635] hover:text-[#174D2C] hover:shadow-lg active:scale-95"
                >
                  🛒 Agregar al carrito
                </button>
              </div>
            )
          )}
        </div>

        {assets.ficha && (
          <a
            href={assets.ficha}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block w-full rounded-full border-2 border-[#183D2B] px-5 py-3 text-center font-bold text-[#183D2B] hover:bg-[#EAF5E5]"
          >
            📄 Ver ficha técnica (PDF)
          </a>
        )}

        <a
          href="#contacto"
          className="mt-5 inline-block font-bold text-green-700"
        >
          Conocer más →
        </a>
      </div>
    </article>
  );
})}

      </div>

      
{cart.length > 0 && (
  <div className="mx-auto mt-10 grid max-w-6xl gap-8 lg:grid-cols-2">

    {/* TARJETA DEL CARRITO */}
    <div className="rounded-2xl border border-green-100 bg-white p-7 shadow-lg">
      <h2 className="text-2xl font-black text-green-900">
        🛒 Mi carrito
      </h2>

      {cart.map((item, index) => (
        <div
          key={index}
          className="mt-5 flex items-center justify-between gap-4 border-b border-green-100 pb-4"
        >
          <div>
            <p className="font-bold text-green-900">{item.name}</p>
            <p className="text-sm text-gray-500">
              {item.volume} litros
            </p>

            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={() =>
                  setCart((currentCart) =>
                    currentCart
                      .map((product, i) =>
                        i === index
                          ? { ...product, quantity: product.quantity - 1 }
                          : product
                      )
                      .filter((product) => product.quantity > 0)
                  )
                }
                className="rounded-lg bg-gray-200 px-3 py-1 font-bold"
              >
                −
              </button>

              <span className="font-bold">{item.quantity}</span>

              <button
                onClick={() =>
                  setCart((currentCart) =>
                    currentCart.map((product, i) =>
                      i === index
                        ? { ...product, quantity: product.quantity + 1 }
                        : product
                    )
                  )
                }
                className="rounded-lg bg-[#183D2B] px-3 py-1 font-bold text-white"
              >
                +
              </button>
            </div>
          </div>

          <p className="font-bold text-green-900">
            ${(item.price * item.quantity).toLocaleString("es-MX")} MXN
          </p>
        </div>
      ))}

      <div className="mt-6 rounded-xl bg-[#EAF5E5] p-5">
        <p className="text-sm font-semibold text-green-800">
          TOTAL DE TU PEDIDO
        </p>
        <p className="mt-2 text-3xl font-black text-green-900">
          ${cart
            .reduce((total, item) => total + item.price * item.quantity, 0)
            .toLocaleString("es-MX")} MXN
        </p>
      </div>
    </div>

    {/* TARJETA DE DATOS DEL CLIENTE */}
    <div className="rounded-2xl border border-green-100 bg-white p-7 shadow-lg">
      <h2 className="text-2xl font-black text-green-900">
        Datos del cliente
      </h2>

      <p className="mt-2 text-sm text-gray-500">
        Completa tus datos para solicitar tu pedido.
      </p>

      <div className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Nombre completo"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full rounded-xl border border-gray-200 p-3"
        />

        <input
          type="text"
          placeholder="Rancho o empresa (opcional)"
          value={customerBusiness}
          onChange={(e) => setCustomerBusiness(e.target.value)}
          className="w-full rounded-xl border border-gray-200 p-3"
        />

        <input
          type="text"
          placeholder="Municipio y estado"
          value={customerLocation}
          onChange={(e) => setCustomerLocation(e.target.value)}
          className="w-full rounded-xl border border-gray-200 p-3"
        />

        <input
          type="tel"
          placeholder="Teléfono de contacto"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="w-full rounded-xl border border-gray-200 p-3"
        />

        <textarea
          placeholder="Comentarios adicionales (opcional)"
          value={customerComments}
          onChange={(e) => setCustomerComments(e.target.value)}
          className="w-full rounded-xl border border-gray-200 p-3"
          rows={3}
        />

        <button
          onClick={sendWhatsAppOrder}
          className="w-full rounded-full bg-green-600 px-6 py-4 font-bold text-white transition hover:bg-green-700"
        >
          Confirmar pedido por WhatsApp
        </button>
      </div>
    </div>

  </div>
)}

        </div>
      </section>

      <section id="nosotros" className="mx-auto max-w-7xl px-6 py-20 text-center">
        <span className="text-5xl">🌱</span>
        <h2 className="mt-5 text-3xl font-black">ESARBRI</h2>
        <p className="mt-3 text-xl font-semibold text-green-700">
          Innovación para el campo.
        </p>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-600">
          Somos una propuesta enfocada en acercar soluciones,
          tecnología e información agrícola a quienes trabajan
          para producir el futuro.
        </p>
      </section>

      <footer id="contacto" className="bg-[#183D2B] px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-black tracking-widest">ESARBRI</h2>
        <p className="mt-2 text-[#B7C48A]">Innovación para el campo.</p>
        <p className="mt-6 text-sm text-green-100">
          © 2026 ESARBRI. Todos los derechos reservados.
        </p>
      </footer>
    </main>
   );
}
