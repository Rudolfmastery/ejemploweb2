import React, { useState } from 'react';
import { Quote, ChevronDown, ChevronUp } from 'lucide-react';
import { FaqItem } from '../types';

const Testimonials: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    { question: "¿Qué servicios ofrece Sonrisas Dental?", answer: "Ofrecemos una gama completa de tratamientos dentales en Bogotá, incluyendo cuidado preventivo, odontología cosmética, ortodoncia, soluciones restaurativas y cirugía oral." },
    { question: "¿Sonrisas Dental es adecuado para chequeos de rutina?", answer: "Absolutamente. Recomendamos chequeos de rutina cada 6 meses y contamos con especialistas para procedimientos avanzados." },
    { question: "¿Aceptan seguros internacionales?", answer: "Sí, trabajamos con muchos proveedores de seguros internacionales para asistir a expatriados y turistas médicos." },
    { question: "¿Por qué es importante la salud oral más allá de una bonita sonrisa?", answer: "La salud oral está vinculada a la salud general, incluyendo la prevención de enfermedades cardíacas y diabetes." },
    { question: "¿Qué hace diferente a Sonrisas Dental de otras clínicas en Bogotá?", answer: "Nuestro enfoque en el paciente, personal bilingüe, tecnología avanzada y equipo integrado de especialistas nos diferencian." },
  ];

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Quote Section */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
          {/* Text Side */}
          <div className="w-full lg:w-1/2">
             <h3 className="text-3xl md:text-4xl font-normal text-gray-900 leading-tight mb-10 tracking-tight">
               “Sonrisas Dental transformó completamente mi confianza. Desde el momento en que entré, el Dr. Restrepo y su equipo me hicieron sentir cómoda y cuidada. Su enfoque gentil me dio la sonrisa que siempre soñé.”
             </h3>
             
             <div className="flex items-center gap-5">
               <div className="text-primary-500">
                 <Quote size={48} className="fill-current" />
               </div>
               <div>
                 <p className="font-bold text-xl text-gray-900">María Fernanda López</p>
                 <p className="text-gray-500 font-medium">Paciente</p>
               </div>
             </div>
          </div>

          {/* Image Side */}
          <div className="w-full lg:w-1/2">
             <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[400px] md:h-[500px] w-full bg-gray-100">
                <img 
                  src="https://i.pinimg.com/1200x/66/db/53/66db53cfc7aed34935c269a620098490.jpg" 
                  className="w-full h-full object-cover" 
                  alt="Tecnología Dental Avanzada" 
                />
             </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-primary-500 font-bold text-sm tracking-wider uppercase mb-2">Preguntas Frecuentes</p>
            <h2 className="text-4xl font-bold text-gray-900">Dudas Comunes</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden transition-colors hover:bg-gray-100">
                <button 
                  className="w-full px-8 py-6 text-left flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span className="font-bold text-lg text-gray-900">{faq.question}</span>
                  {openFaq === index ? <ChevronUp className="text-primary-500 flex-shrink-0" /> : <ChevronDown className="text-gray-400 flex-shrink-0" />}
                </button>
                <div 
                  className={`px-8 overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaq === index ? 'max-h-40 pb-8 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;