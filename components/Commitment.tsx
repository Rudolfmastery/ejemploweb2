import React from 'react';
import { Heart, FileText, Users, ArrowRight } from 'lucide-react';

const Commitment: React.FC = () => {
  return (
    <div className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center px-4 mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprometidos con tu Bienestar</h2>
        <p className="text-gray-600">
          En Sonrisas Dental, creemos que una sonrisa saludable es clave para la confianza y el bienestar. Nuestro equipo de expertos está dedicado a brindar una atención de alta calidad centrada en el paciente.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow text-center group">
            <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center text-primary-500 mb-6 group-hover:scale-110 transition-transform">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Convenios y Seguros</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Trabajamos con las principales aseguradoras colombianas como Sura, Sanitas y Allianz para que tu cuidado sea accesible.
            </p>
          </div>

          {/* Card 2 (Active) */}
          <div className="bg-primary-500 p-8 rounded-2xl shadow-xl text-center transform md:-translate-y-4">
            <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center text-white mb-6">
              <FileText size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Especialistas Top</h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Nuestro equipo incluye especialistas renombrados de las mejores universidades de Colombia y el extranjero.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow text-center group">
            <div className="w-16 h-16 mx-auto bg-green-50 rounded-full flex items-center justify-center text-primary-500 mb-6 group-hover:scale-110 transition-transform">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Experiencia sin Dolor</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Técnicas avanzadas de sedación y un enfoque suave aseguran una visita cómoda cada vez.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Commitment;