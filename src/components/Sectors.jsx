import {
    Hotel,
    Building2,
    House,
    Factory,
  } from "lucide-react";
  
  const sectors = [
    {
      icon: Hotel,
      title: "Hoteles",
      text: "WiFi para huéspedes, VLAN, roaming, CCTV y administración centralizada.",
    },
    {
      icon: Building2,
      title: "Empresas",
      text: "Redes empresariales, switching administrable, fibra óptica y seguridad.",
    },
    {
      icon: House,
      title: "Residencial Premium",
      text: "Domótica, WiFi Mesh, videovigilancia y conectividad inteligente.",
    },
    {
      icon: Factory,
      title: "Industria y Gobierno",
      text: "Infraestructura crítica, monitoreo y soluciones de alta disponibilidad.",
    },
  ];
  
  function Sectors() {
    return (
      <section id="sectores" className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-5xl font-black text-center">
            Sectores que atendemos
          </h2>
  
          <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto">
            Adaptamos cada solución a las necesidades específicas de cada tipo de cliente.
          </p>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
  
            {sectors.map((sector) => {
              const Icon = sector.icon;
  
              return (
                <div
                  key={sector.title}
                  className="rounded-2xl border border-gray-200 p-8 hover:shadow-xl transition duration-300"
                >
                  <Icon className="text-blue-700 mb-6" size={42} />
  
                  <h3 className="text-xl font-bold mb-3">
                    {sector.title}
                  </h3>
  
                  <p className="text-gray-600 leading-7">
                    {sector.text}
                  </p>
  
                </div>
              );
            })}
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Sectors;