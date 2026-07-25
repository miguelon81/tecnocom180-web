import { motion } from "framer-motion";
import Button from "./Button";

function Hero() {
  return (
    <section className="min-h-screen pt-28 lg:pt-20 flex items-center bg-gradient-to-br from-white via-slate-50 to-blue-100">

<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 px-6 lg:px-8 items-center">

        <motion.div
          initial={{opacity:0,y:40}}
          animate={{opacity:1,y:0}}
          transition={{duration:.8}}
        >

          <p className="text-blue-700 font-semibold uppercase tracking-[5px] mb-4">
            Tecnocom180
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-gray-900">

            Diseñamos
            <br />

            infraestructura
            <br />

            <span className="text-blue-700">
              tecnológica confiable.
            </span>

          </h1>

          <p className="mt-8 text-lg text-gray-600 leading-8 max-w-xl">

                  Redes empresariales, WiFi profesional,
                  fibra óptica, videovigilancia,
                  domótica y soluciones de conectividad
                  para empresas, hoteles e industria.
          </p>

          <div className="flex gap-5 mt-10">

          <Button href= "https://wa.me/528442122271"variant="primary">
            Solicitar asesoría
          </Button>

          <Button variant="secondary"href="#servicios">
          Nuestros servicios
          </Button>

          </div>

        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 60 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.9 }}
           className="relative flex justify-center items-center"
         >
         
           <div className="absolute -z-10 h-96 w-96 rounded-full bg-blue-200 blur-3xl opacity-50"></div>
         
           <img
             src="/proyectos/rack (12).webp"
             alt="Rack de comunicaciones"
             className="rounded-3xl shadow-2xl w-full max-w-2xl object-cover"
           />
         
        </motion.div>

      </div>

    </section>
  );
}

export default Hero;