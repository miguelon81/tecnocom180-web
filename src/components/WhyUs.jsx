import {
    ShieldCheck,
    Wifi,
    Cable,
    Headphones,
  } from "lucide-react";
  
  const items = [
    {
      icon: ShieldCheck,
      title: "Implementación Profesional",
      text: "Cada proyecto se diseña pensando en estabilidad, seguridad y crecimiento futuro.",
    },
    {
      icon: Wifi,
      title: "WiFi Empresarial",
      text: "Cobertura optimizada para hoteles, oficinas, comercios y espacios de alta densidad.",
    },
    {
      icon: Cable,
      title: "Infraestructura Escalable",
      text: "Redes cableadas y fibra óptica preparadas para soportar nuevas tecnologías.",
    },
    {
      icon: Headphones,
      title: "Soporte Especializado",
      text: "Acompañamiento antes, durante y después de la implementación.",
    },
  ];
  
  function WhyUs() {
    return (
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-5xl font-black text-center">
            ¿Por qué Tecnocom180?
          </h2>
  
          <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto">
            Más que instalar equipos, diseñamos soluciones tecnológicas
            confiables que ayudan a mantener tu operación funcionando.
          </p>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
  
            {items.map((item) => {
              const Icon = item.icon;
  
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-200 p-8 hover:shadow-xl transition"
                >
                  <Icon
                    className="text-blue-700 mb-6"
                    size={42}
                  />
  
                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>
  
                  <p className="text-gray-600 leading-7">
                    {item.text}
                  </p>
  
                </div>
              );
            })}
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default WhyUs;