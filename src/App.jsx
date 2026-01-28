import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import aero from "./assets/aero.jfif";

function App() {
  return (
    <main className="min-h-screen bg-[#1B3044] flex items-center justify-center">
      <section className="py-16 md:py-24 w-full">
        <div className="mx-auto max-w-6xl px-4 text-center">

          {/* Image */}
          <div className="mb-8 flex justify-center">
            <img
              src={aero}
              alt="Visa"
              className="h-32 w-32 rounded-full object-cover"
            />
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Apply for Your Visa Today
          </h1>

          {/* Paragraph */}
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            We provide fast, reliable, and hassle-free visa processing services.
            Let us help you with your travel documentation needs.
          </p>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/17823039887"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block transform hover:scale-105 transition-transform duration-200"
          >
            <button className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-lg px-8 py-6 rounded-xl shadow-lg shadow-green-900/20">
              <FaWhatsapp className="text-2xl" />
              Contact on WhatsApp
            </button>
          </a>

        </div>
      </section>
    </main>
  );
}

export default App;
