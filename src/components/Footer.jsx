function Footer() {
    return (
      <footer className="bg-slate-950 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
  
          <div>
            <img
              src="/logoinv.png"
              alt="Tecnocom180"
              className="h-22"
            />
          </div>
  
          <div className="text-center text-gray-400">
            <p>Tu socio en telecomunicaciones</p>
            <p className="mt-2">
              © 2026 Tecnocom180. Todos los derechos reservados.
            </p>
          </div>
  
        </div>
      </footer>
    );
  }
  
  export default Footer;