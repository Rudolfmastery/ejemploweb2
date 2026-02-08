import React from 'react';
import { Play, Star } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="bg-primary-900 relative overflow-hidden min-h-[calc(100vh-80px)] flex items-center py-16 md:py-0">
      
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary-500/5 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Content */}
          <div className="w-full md:w-1/2 relative z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8 tracking-tight">
              Excelencia Dental <br />
              Diseñada Para <br />
              <span className="text-primary-500">Tu Bienestar</span>
            </h1>
            <p className="text-gray-300 text-lg mb-10 max-w-lg leading-relaxed">
              Descubre una nueva era en odontología donde la tecnología avanzada se encuentra con la atención personalizada para crear sonrisas saludables y duraderas.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <button className="bg-primary-500 hover:bg-primary-400 text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-primary-500/20">
                Empezar Ahora
              </button>
              <button className="group flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all font-semibold backdrop-blur-sm">
                Conoce la Clínica <Play size={18} className="fill-current group-hover:scale-110 transition-transform" />
              </button>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex -space-x-4">
                <img className="w-12 h-12 rounded-full border-2 border-primary-900 object-cover" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" alt="User" />
                <img className="w-12 h-12 rounded-full border-2 border-primary-900 object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" alt="User" />
                <img className="w-12 h-12 rounded-full border-2 border-primary-900 object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100" alt="User" />
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-primary-500 fill-primary-500" />)}
                </div>
                <p className="text-white text-sm font-medium">
                  12.5K+ <span className="text-gray-400 font-normal ml-1">Pacientes Satisfechos</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Images (Creative Layout) */}
          <div className="w-full md:w-1/2 relative mt-12 md:mt-0">
             <div className="relative h-[450px] md:h-[550px] lg:h-[600px] w-full">
                {/* Main Image Masked - Removed negative margins to keep it aligned */}
                <div className="absolute inset-0 rounded-tl-[80px] rounded-br-[80px] rounded-tr-[30px] rounded-bl-[30px] overflow-hidden border-4 border-white/5 shadow-2xl z-10">
                   <img src="https://i.pinimg.com/736x/69/05/20/690520eac20a2b372e3cfac08f6eb156.jpg" className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700" alt="Tratamiento Dental" />
                   {/* Gradient Overlay */}
                   <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>

                {/* Floating Circle Image - Adjusted position to be contained */}
                <div className="absolute -bottom-6 -left-6 w-32 h-32 md:w-40 md:h-40 rounded-full border-[8px] border-primary-900 overflow-hidden shadow-2xl z-20 bg-primary-800">
                   <img src="https://i.pinimg.com/736x/df/42/f7/df42f74156f418e60874d54dee8418be.jpg" className="object-cover w-full h-full" alt="Detalle Procedimiento" />
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-5 -right-5 w-20 h-20 bg-primary-500/20 rounded-full blur-xl pointer-events-none"></div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;