import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Commitment from './components/Commitment';
import Specialist from './components/Specialist';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white selection:bg-primary-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Features />
        <Commitment />
        <Specialist />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;