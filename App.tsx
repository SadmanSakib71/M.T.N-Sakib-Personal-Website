import React from "react";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

const App: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#050505]">
      {/* Permanent Fixed Left Sidebar on Desktop */}
      <Navbar />

      {/* Scrollable Main Content on the Right */}
      <main className="flex-1 lg:ml-[320px] transition-all duration-500 pt-16 lg:pt-0">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />

        <footer className="py-12 sm:py-16 md:py-20 px-6 sm:px-8 lg:px-24 border-t border-white/5 bg-[#030303]">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
            <div className="text-center md:text-left">
              <h4 className="text-lg sm:text-xl font-black text-white tracking-tighter mb-2">
                M.T.N Sakib
              </h4>
              <p className="text-zinc-600 text-[10px] sm:text-xs tracking-widest uppercase">
                Building the future of software.
              </p>
            </div>
            <div className="text-orange-700 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-center">
              &copy; {new Date().getFullYear()} — Dhaka, BD
            </div>
            {/* <div className="flex gap-8">
              {["LN", "GH", "TW", "IG"].map((soc) => (
                <a
                  key={soc}
                  href="#"
                  className="text-zinc-600 hover:text-white transition-colors font-bold text-xs"
                >
                  {soc}
                </a>
              ))}
            </div> */}
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
