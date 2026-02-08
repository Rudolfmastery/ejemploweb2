import React from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <div className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left: Single Large Image */}
            <div className="w-full lg:w-1/2">
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[600px] w-full">
                    <img 
                        src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=1000" 
                        alt="Comprehensive Dental Care" 
                        className="w-full h-full object-cover"
                    />
                    {/* Optional overlay gradient */}
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>
            </div>

            {/* Right: Content */}
            <div className="w-full lg:w-1/2">
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-[1.2]">
                    Cuidado Dental Integral <br/> para Cada Sonrisa
                </h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    Ofrecemos una gama completa de tratamientos dentales diseñados para mantener tu sonrisa saludable, hermosa y segura.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 mb-10">
                    {[
                        "Odontología Preventiva", "Odontología Pediátrica",
                        "Odontología Cosmética", "Implantes Dentales",
                        "Ortodoncia", "Cirugía Oral",
                        "Odontología Restaurativa", "Tratamiento de Conducto"
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                             <div className="w-6 h-6 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 text-primary-500">
                                <Check size={14} strokeWidth={4} />
                             </div>
                             <span className="font-bold text-gray-800 text-base">{item}</span>
                        </div>
                    ))}
                </div>

                <p className="text-gray-500 text-sm mb-8 leading-relaxed border-l-4 border-primary-100 pl-4">
                    Nuestros servicios combinan tecnología avanzada, cuidado suave y soluciones personalizadas para asegurar que cada paciente reciba la mejor experiencia posible.
                </p>

                <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-primary-500/30 transform hover:-translate-y-1">
                    Ver Servicios <ArrowUpRight size={20} />
                </button>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Features;