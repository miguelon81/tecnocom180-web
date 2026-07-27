import { useState } from "react";

const images = [
    "/proyectos/acc1.webp",
    "/proyectos/alarma.webp",
    "/proyectos/alcal1.webp",
    "/proyectos/alm.webp",
    "/proyectos/ap (2).webp",
    "/proyectos/ap (3).webp",
    "/proyectos/ap (4).webp",
    "/proyectos/ap (5).webp",
    "/proyectos/ap (6).webp",
    "/proyectos/ap (7).webp",
    "/proyectos/ap.webp",
    "/proyectos/arboledas2.webp",
    "/proyectos/brus2.webp",
    "/proyectos/bruselas1HM.webp",
    "/proyectos/cam (10).webp",
    "/proyectos/cam (11).webp",
    "/proyectos/cam (13).webp",
    "/proyectos/cam (14).webp",
    "/proyectos/cam (15).webp",
    "/proyectos/cam (16).webp",
    "/proyectos/cam (17).webp",
    "/proyectos/cam (18).webp",
    "/proyectos/cam (2).webp",
    "/proyectos/cam (3).webp",
    "/proyectos/cam (4).webp",
    "/proyectos/cam (5).webp",
    "/proyectos/cam (6).webp",
    "/proyectos/cam (7).webp",
    "/proyectos/cam (8).webp",
    "/proyectos/cam (9).webp",
    "/proyectos/cam mtto.webp",
    "/proyectos/cam.webp",
    "/proyectos/cam1.webp",
    "/proyectos/cam3.webp",
    "/proyectos/cambium.webp",
    "/proyectos/camdual.webp",
    "/proyectos/cte.webp",
    "/proyectos/cte (10).webp",
    "/proyectos/cte (12) cam.webp",
    "/proyectos/cte (13).webp",
    "/proyectos/cte (14)  cam.webp",
    "/proyectos/cte (15)  cam.webp",
    "/proyectos/cte (18).webp",
    "/proyectos/cte (2) cam.webp",
    "/proyectos/cte (2).webp",
    "/proyectos/cte (21) despues.webp",
    "/proyectos/cte (3) cam.webp",
    "/proyectos/cte (3).webp",
    "/proyectos/cte (4) cam.webp",
    "/proyectos/cte (4).webp",
    "/proyectos/cte (5) cam.webp",
    "/proyectos/cte (6) cam.webp",
    "/proyectos/cte (7).webp",
    "/proyectos/cte (8) cam.webp",
    "/proyectos/cte (9) cam.webp",
    "/proyectos/despues (4).webp",
    "/proyectos/dvr (2).webp",
    "/proyectos/dvr (3).webp",
    "/proyectos/dvr (5).webp",
    "/proyectos/dvr (6).webp",
    "/proyectos/dvr (7).webp",
    "/proyectos/dvr.webp",
    "/proyectos/fuente (2).webp",
    "/proyectos/fuente.webp",
    "/proyectos/hdd.webp",
    "/proyectos/ho.webp",
    "/proyectos/hotel (2).webp",
    "/proyectos/hotel (4).webp",
    "/proyectos/hotel (5).webp",
    "/proyectos/inst (3).webp",
    "/proyectos/interfon1.webp",
    "/proyectos/interfon2.webp",
    "/proyectos/mosacio.webp",
    "/proyectos/mosaico (10).webp",
    "/proyectos/mosaico (12).webp",
    "/proyectos/mosaico (16).webp",
    "/proyectos/mosaico (171).webp",
    "/proyectos/mosaico (2).webp",
    "/proyectos/mosaico (3).webp",
    "/proyectos/mosaico (4).webp",
    "/proyectos/mosaico (5).webp",
    "/proyectos/mosaico (6).webp",
    "/proyectos/mosaico (7).webp",
    "/proyectos/mosaico.webp",
    "/proyectos/mosaico2.webp",
    "/proyectos/mosaico3.webp",
    "/proyectos/mosaico5.webp",
    "/proyectos/mtto camara.webp",
    "/proyectos/omada1.webp",
    "/proyectos/poste cam.webp",
    "/proyectos/poste.webp",
    "/proyectos/ptz (2).webp",
    "/proyectos/ptz (3).webp",
    "/proyectos/ptz (4).webp",
    "/proyectos/ptz1.webp",
    "/proyectos/ptz3.webp",
    "/proyectos/rack (10).webp",
    "/proyectos/rack (12).webp",
    "/proyectos/rack (3).webp",
    "/proyectos/rack (4).webp",
    "/proyectos/rack (5).webp",
    "/proyectos/rack (8).webp",
    "/proyectos/rack empotrado1.webp",
    "/proyectos/rack.webp",
    "/proyectos/rack1.webp",
    "/proyectos/rack2.webp",
    "/proyectos/rackok.webp",
    "/proyectos/sembrado.webp",
    "/proyectos/sembrado2.webp",
    "/proyectos/sembrado3 (1).webp",
    "/proyectos/sembrado4.webp",
    "/proyectos/sembrado5.webp",
    "/proyectos/sw1 (2).webp",
    "/proyectos/sw1.webp",
    "/proyectos/tester (2).webp",
    "/proyectos/tester (3).webp",
    "/proyectos/tester.webp",
    "/proyectos/ubqtmap.webp",
    "/proyectos/ume1.webp",
    "/proyectos/ups.webp",
    "/proyectos/videoportero despues (3).webp",
    "/proyectos/videoportero despues.webp",

  ];
  
  function Gallery() {
    const [mostrarTodo, setMostrarTodo] = useState(false);
    return (
      <section
        id="proyectos"
        className="py-28 bg-slate-100"
      >
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-5xl font-black text-center">
            Proyectos Destacados
          </h2>
  
          <p className="text-center text-gray-600 mt-5 max-w-3xl mx-auto">
            Algunas imágenes de proyectos reales desarrollados por Tecnocom180.
          </p>
  
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
  
          {images
            .slice(0, mostrarTodo ? images.length : 9)
            .map((img) => (
  
              <div
                key={img}
                className="overflow-hidden rounded-3xl shadow-lg group"
              >
  
                <img
                  src={img}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                />
  
              </div>
  
            ))}
  
          </div>
            {images.length > 10 && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setMostrarTodo(!mostrarTodo)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                {mostrarTodo ? "Ver menos" : "Ver más proyectos"}
                 
              </button>
            </div>
            
        )}
        </div>
      </section>
      
    );
    
    
    
  }
  
  export default Gallery;