import { Award, Users, ShieldCheck } from "lucide-react";

function About() {
  return (
    <section id="nosotros" className="py-28 bg-slate-100">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-black text-center">
          Nosotros
        </h2>

        <p className="text-xl text-gray-600 leading-9 text-center max-w-4xl mx-auto mt-10">
          En <strong>Tecnocom180</strong> diseñamos e implementamos soluciones
          de telecomunicaciones para empresas, hoteles, comercios e instituciones.
          Nuestro objetivo es entregar infraestructura estable, segura y preparada
          para crecer con tu negocio.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="text-center">
            <Award className="mx-auto text-blue-700" size={48} />
            <h3 className="font-bold text-xl mt-5">
              Calidad
            </h3>
            <p className="text-gray-600 mt-3">
              Equipos y soluciones profesionales.
            </p>
          </div>

          <div className="text-center">
            <Users className="mx-auto text-blue-700" size={48} />
            <h3 className="font-bold text-xl mt-5">
              Asesoría
            </h3>
            <p className="text-gray-600 mt-3">
              Acompañamiento desde el diseño hasta la puesta en marcha.
            </p>
          </div>

          <div className="text-center">
            <ShieldCheck className="mx-auto text-blue-700" size={48} />
            <h3 className="font-bold text-xl mt-5">
              Confianza
            </h3>
            <p className="text-gray-600 mt-3">
              Soluciones pensadas para operar 24/7.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;