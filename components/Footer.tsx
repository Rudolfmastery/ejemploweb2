import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#081f1a] text-white pt-20 pb-8 border-t border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Newsletter Section */}
        <div className="bg-primary-900/50 rounded-3xl p-8 md:p-12 mb-16 border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-1/2">
             <h2 className="text-3xl font-bold mb-2">Únete al Club de Sonrisas Sanas</h2>
             <p className="text-gray-400">Recibe consejos de nuestros especialistas en Bogotá y ofertas exclusivas.</p>
          </div>
          <div className="w-full md:w-1/2 flex gap-2">
            <input 
              type="email" 
              placeholder="Tu correo electrónico" 
              className="bg-white/5 border border-white/10 text-white px-6 py-4 rounded-xl w-full focus:outline-none focus:border-primary-500 transition-colors"
            />
            <button className="bg-primary-500 hover:bg-primary-400 text-primary-900 px-8 py-4 rounded-xl font-bold transition-all whitespace-nowrap">
              Suscribirse
            </button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 border-b border-white/10 pb-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center font-bold text-xl text-[#081f1a]">S</div>
               <div className="flex flex-col">
                  <span className="text-2xl font-bold leading-none">Sonrisas Dental</span>
                  <span className="text-[10px] tracking-[0.2em] text-primary-500 uppercase">Est. 2005</span>
               </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Somos una clínica dental líder en Colombia, combinando tecnología avanzada con la calidez de la hospitalidad latinoamericana.
            </p>
            <div className="flex gap-4 pt-2">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-500 hover:text-[#081f1a] transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary-500 inline-block"></span> Enlaces Rápidos
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              {['Sobre Sonrisas Dental', 'Nuestros Especialistas', 'Tratamientos', 'Antes y Después', 'Pacientes Internacionales', 'Reservar Cita'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-primary-500 hover:translate-x-1 transition-all inline-block">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary-500 inline-block"></span> Contáctanos
            </h4>
            <ul className="space-y-6 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 shrink-0 mt-1" size={18} />
                <span>Carrera 15 # 124-30<br/>Edificio Santa Bárbara, Of. 502<br/>Bogotá D.C., Colombia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 shrink-0" size={18} />
                <a href="tel:+576011234567" className="hover:text-white">+57 (601) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 shrink-0" size={18} />
                <a href="mailto:citas@sonrisasdental.co" className="hover:text-white">citas@sonrisasdental.co</a>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="font-bold text-lg mb-6 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-primary-500 inline-block"></span> Horarios de Atención
            </h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="flex items-center gap-2"><Clock size={14}/> Lun - Vie</span>
                <span className="text-white">7:00 AM - 7:00 PM</span>
              </li>
              <li className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="flex items-center gap-2"><Clock size={14}/> Sábado</span>
                <span className="text-white">8:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between items-center pt-1 opacity-60">
                <span className="flex items-center gap-2"><Clock size={14}/> Domingo</span>
                <span>Cerrado</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 Clínica Dental Sonrisas S.A.S. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-500 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Términos</a>
            <a href="#" className="hover:text-primary-500 transition-colors">Mapa del sitio</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;