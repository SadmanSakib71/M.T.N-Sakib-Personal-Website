import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center px-6 sm:px-8 lg:px-24 relative overflow-hidden pt-20 lg:pt-0"
    >
      <div className="absolute top-0 right-0 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px] bg-indigo-600/10 rounded-full blur-[100px] sm:blur-[120px] md:blur-[140px] lg:blur-[160px] -mr-32 sm:-mr-48 md:-mr-56 lg:-mr-64 -mt-32 sm:-mt-40 md:-mt-48 lg:-mt-64"></div>

      <div className="max-w-5xl">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-[0.85] text-white mb-6 sm:mb-8 md:mb-10">
          Software
          <span
            className="outline-text ml-2 sm:ml-3 md:ml-4 text-orange-600 block sm:inline"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
          >
            Engineer
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-zinc-400 max-w-xl font-light leading-relaxed mb-8 sm:mb-10 md:mb-12">
          I'm Frontend Developer with expertise in
          <span className="text-white font-medium">
            {" "}
            JavaScript, React, Next js, Typescript, Bootstrap, and Tailwind CSS
            for building responsive and dynamic user interfaces.
          </span>{" "}
          Experienced in integrating front-end applications with backend APIs to
          create seamless user experiences. Beginner-level proficiency in
          backend development with Node.js, Express.js, and MongoDB, including
          exposure to building and managing basic SaaS product backends and
          RESTful APIs. Passionate about expanding full-stack development skills
          and leveraging modern web technologies to contribute effectively to
          end-to-end projects.
        </p>
        <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6">
          <a
            href="#projects"
            className="px-8 sm:px-10 py-3 sm:py-4 bg-white text-black text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all duration-300 text-center"
          >
            View Works
          </a>
          <a
            href="#contact"
            className="px-8 sm:px-10 py-3 sm:py-4 border border-white/10 text-white text-xs sm:text-sm font-bold uppercase tracking-widest hover:border-orange-600 transition-all duration-300 text-center"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
