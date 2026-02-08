import React from 'react';
import { Stethoscope, ArrowUpRight, HeartPulse } from 'lucide-react';

const Specialist: React.FC = () => {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Content Side */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
             <div className="flex items-center gap-2 mb-4">
                <Stethoscope className="text-primary-500" size={20} />
                <span className="text-primary-500 font-bold text-sm tracking-widest uppercase">
                  Nuestros Especialistas
                </span>
             </div>
             
             <h2 className="text-4xl md:text-5xl md:leading-tight font-bold text-gray-900 mb-6">
               Expertos Especialistas <br/> Colombianos
             </h2>
             
             <p className="text-gray-600 text-lg mb-8 leading-relaxed">
               Nuestro equipo consiste en profesionales altamente capacitados como el Dr. Camilo Restrepo (Ortodoncia) y la Dra. Valentina Torres (Cirugía Oral). Traemos experiencia de clase mundial a Bogotá.
             </p>

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
               <div className="flex flex-col gap-3">
                 <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center">
                   <Stethoscope size={24} />
                 </div>
                 <h4 className="font-bold text-gray-900">Cuidado integral para <br/> toda la familia</h4>
               </div>
               <div className="flex flex-col gap-3">
                 <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-500 flex items-center justify-center">
                   <HeartPulse size={24} />
                 </div>
                 <h4 className="font-bold text-gray-900">Estándares internacionales <br/> de higiene y seguridad</h4>
               </div>
             </div>

             <button className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-primary-500/30 hover:-translate-y-1">
               Conoce al Equipo <ArrowUpRight size={20} />
             </button>
          </div>

          {/* Image Side - Single Image */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] lg:h-[600px]">
              <img 
                src="https://i.pinimg.com/736x/ba/b2/f8/bab2f8c7b68916b00654a48f17cf102c.jpg" 
                className="w-full h-full object-cover" 
                alt="Dental Specialist Team" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none"></div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Banner Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32">
        <div className="bg-[#0C2D26] rounded-[2.5rem] relative overflow-hidden flex flex-col md:flex-row shadow-2xl min-h-[450px]">
           
           {/* Left: Image Full Fill */}
           <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img 
                src="https://i.pinimg.com/1200x/88/87/d5/8887d5a4eb5cd211b4d26c3ec636b397.jpg" 
                className="w-full h-full object-cover absolute inset-0" 
                alt="Dentist with tools" 
              />
              <div className="absolute inset-0 bg-[#0C2D26]/10 mix-blend-multiply"></div>
           </div>

           {/* Right: Content */}
           <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center text-white relative z-10">
             {/* Background decoration */}
             <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1ABC9C] opacity-5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>
             
             <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
               ¿Nuevo en Sonrisas Dental? <br/> 
               <span className="text-[#1ABC9C]">¡Paquete de Bienvenida Exclusivo!</span>
             </h2>
             <p className="text-gray-300 mb-8 text-lg leading-relaxed">
               Los pacientes nuevos en Bogotá reciben una consulta y limpieza de cortesía con su primer tratamiento. Experimenta la diferencia hoy mismo.
             </p>
             <div className="flex justify-start">
                <button className="bg-[#1ABC9C] hover:bg-[#15967d] text-[#0C2D26] px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:translate-x-1 shadow-lg shadow-[#1ABC9C]/20">
                    Reclamar Oferta <ArrowUpRight size={20} />
                </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Specialist;