import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center px-8 lg:px-24 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[160px] -mr-64 -mt-64"></div>

      <div className="max-w-5xl">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] text-white mb-10">
          Software
          <span
            className=" outline-text ml-4 text-orange-600"
            style={{ WebkitTextStroke: "1px rgba(255,255,255,0.1)" }}
          >
            Engineer
          </span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 max-w-xl font-light leading-relaxed mb-12">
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
        <div className="flex flex-wrap gap-6">
          <a
            href="#projects"
            className="px-10 py-4 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all duration-300"
          >
            View Works
          </a>
          <a
            href="#contact"
            className="px-10 py-4 border border-white/10 text-white text-sm font-bold uppercase tracking-widest hover:border-orange-600 transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
