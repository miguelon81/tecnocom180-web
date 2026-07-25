import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section
      id="servicios"
      className="py-28 bg-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Soluciones Tecnológicas
        </h2>

        <p className="text-center text-gray-600 mt-6 max-w-3xl mx-auto">
          Diseñamos infraestructura tecnológica confiable para empresas,
          hoteles, comercios e instituciones que requieren conectividad,
          seguridad y continuidad operativa.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">

          <ServiceCard
            image="/proyectos/heatm.webp"
            title="WiFi Profesional"
            description="Cobertura de alta densidad, roaming inteligente y administración centralizada con plataformas empresariales."
          />

          <ServiceCard
            image="/proyectos/inst (2).webp"
            title="Fibra Óptica"
            description="Diseño e implementación de enlaces de fibra óptica para máxima velocidad y confiabilidad."
          />

          <ServiceCard
            image="/proyectos/mosaico.webp"
            title="Videovigilancia"
            description="Soluciones IP y analíticas inteligentes para proteger personas, instalaciones y activos."
          />

        </div>

      </div>
    </section>
  );
}

export default Services;