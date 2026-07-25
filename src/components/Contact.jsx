import { Phone, Mail, MapPin } from "lucide-react";
import Button from "./Button";

function Contact() {
  return (
    <section id="contacto" className="py-28 bg-white">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-5xl font-black">
          Hablemos de tu proyecto
        </h2>

        <p className="text-gray-600 mt-6 text-lg">
          Cuéntanos qué necesitas y con gusto te asesoraremos.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          <div>
            <Phone className="mx-auto text-blue-700" size={40} />
            <h3 className="font-bold mt-4">WhatsApp</h3>
            <p>844 212 2271</p>
          </div>

          <div>
            <Mail className="mx-auto text-blue-700" size={40} />
            <h3 className="font-bold mt-4">Correo</h3>
            <p>tecnocom180@gmx.es</p>
          </div>

          <div>
            <MapPin className="mx-auto text-blue-700" size={40} />
            <h3 className="font-bold mt-4">Cobertura</h3>
            <p>Puebla y zona centro</p>
          </div>

        </div>

        <div className="mt-14">
          <Button href="https://wa.me/528442122271?text=Hola%20Tecnocom180,%20me%20interesa%20una%20asesor%C3%ADa.">
            Solicitar asesoría por WhatsApp
          </Button>
        </div>

      </div>
    </section>
  );
}

export default Contact;