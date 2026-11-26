
const products = [
  {
    name: "RQDILAND 1",
    category: "Nutrición vegetal",
    stage: "Etapa vegetativa",
    description: "Producto destinado a la etapa vegetativa del cultivo.",
  },
  {
    name: "RQDILAND 2",
    category: "Nutrición vegetal",
    stage: "Floreo y amarre de fruta",
    description: "Producto destinado a la etapa de floración y amarre de fruta.",
  },
  {
    name: "RQDILAND 3",
    category: "Nutrición vegetal",
    stage: "Llenado de fruta",
    description: "Producto destinado a la etapa de llenado de fruta.",
  },
  {
    name: "KAMIFUL",
    category: "Bioestimulante",
    stage: "Consultar ficha técnica",
    description: "Consulta su información técnica y recomendaciones de uso.",
  },
  {
    name: "RADILAN",
    category: "Bioestimulante",
    stage: "Consultar ficha técnica",
    description: "Consulta su información técnica y recomendaciones de uso.",
  },
  {
    name: "LAXMIN",
    category: "Bioestimulante",
    stage: "Consultar ficha técnica",
    description: "Consulta su información técnica y recomendaciones de uso.",
  },
  {
    name: "MIKELE",
    category: "Bioestimulante",
    stage: "Consultar ficha técnica",
    description: "Consulta su información técnica y recomendaciones de uso.",
  },
];



export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7FAF5] text-[#174D2C]">
      <header className="bg-[#174D2C] text-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="text-3xl font-black tracking-wider">
            ESARBRI<span className="text-[#A3E635]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <a href="#" className="text-[#A3E635]">Inicio</a>
            <a href="#productos" className="hover:text-[#A3E635]">Productos</a>
            <a href="#nosotros" className="hover:text-[#A3E635]">Nosotros</a>
            <a href="#contacto" className="hover:text-[#A3E635]">Contacto</a>
          </div>

          <a href="#productos" className="rounded-full bg-[#A3E635] px-5 py-2.5 font-bold text-[#174D2C] hover:bg-white">
            Explorar
          </a>
        </nav>
      </header>

     
<h1 className="mt-8 max-w-3xl text-5xl font-black leading-tight md:text-7xl">
  Cultivamos ideas,
  <span className="block text-[#A3E635]">
    impulsamos el futuro.
  </span>
</h1>



          <p className="mt-6 max-w-xl text-lg leading-8 text-green-100">
            Descubre soluciones agrícolas y bioestimulantes
            para acompañar el desarrollo y productividad
            de tus cultivos.
          </p>

          <a href="#productos" className="mt-9 inline-block rounded-full bg-[#A3E635] px-8 py-4 font-bold text-[#174D2C] hover:bg-white">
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

      <section id="productos" className="bg-[#EAF5E5] px-6 py-20">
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
            {products.map((product) => (
              <article key={product.name} className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAF5E5] text-5xl">
                  {product.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold">{product.name}</h3>
                <p className="mt-3 leading-7 text-gray-600">{product.description}</p>
                <a href="#contacto" className="mt-6 inline-block font-bold text-green-700">
                  Conocer más →
                </a>
              </article>
            ))}
          </div>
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

      <footer id="contacto" className="bg-[#174D2C] px-6 py-10 text-center text-white">
        <h2 className="text-2xl font-black tracking-widest">ESARBRI</h2>
        <p className="mt-2 text-[#A3E635]">Innovación para el campo.</p>
        <p className="mt-6 text-sm text-green-100">
          © 2026 ESARBRI. Todos los derechos reservados.
        </p>
      </footer>
    </main>
  );
}
