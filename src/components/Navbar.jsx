import { Menu, X } from "lucide-react";
import { useState } from "react";
import Button from "./Button";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    
    <header className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-200 z-50">
     <div className="max-w-7xl mx-auto h-16 md:h-20 px-5 flex items-center justify-between">

        <img
          src="/logo.png"
          alt="Tecnocom180"
          className="h-10 md:h-14 lg:h-16 w-auto"
        />

        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">

          <a href="#servicios" className="hover:text-blue-700 transition">
            Servicios
          </a>

          <a href="#sectores" className="hover:text-blue-700 transition">
            Sectores
          </a>

          <a href="#nosotros" className="hover:text-blue-700 transition">
            Nosotros
          </a>

          <a href="#contacto" className="hover:text-blue-700 transition">
            Contacto
          </a>

          <Button href="https://wa.me/528442122271">
            Solicitar asesoría
          </Button>

        </nav>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>
      {menuOpen && (
  <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">

    <a
      href="#servicios"
      className="block px-6 py-4"
      onClick={() => setMenuOpen(false)}
    >
      Servicios
    </a>

    <a
      href="#sectores"
      className="block px-6 py-4"
      onClick={() => setMenuOpen(false)}
    >
      Sectores
    </a>

    <a
      href="#nosotros"
      className="block px-6 py-4"
      onClick={() => setMenuOpen(false)}
    >
      Nosotros
    </a>

    <a
      href="#contacto"
      className="block px-6 py-4"
      onClick={() => setMenuOpen(false)}
    >
      Contacto
    </a>

    <div className="p-6">
      <Button href="https://wa.me/528442122271">
        Solicitar asesoría
      </Button>
    </div>

  </div>
)}
    </header>
  );
}

export default Navbar;