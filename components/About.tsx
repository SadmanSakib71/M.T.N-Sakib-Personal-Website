import React from "react";

const About: React.FC = () => {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 md:py-32 px-6 sm:px-8 lg:px-24 border-t border-white/5"
    >
      <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 md:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6 sm:mb-8">
            My Philosophy
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
            Frontend isn't decoration; it's a contract with the user. I build
            interfaces that are predictable, responsive, and worthy of trust.
          </p>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed">
            Specializing in React, Javascript, Next js, Tailwind, and RESTful
            APIs. I bridge the gap between heavy data operations and fluid,
            responsive interfaces.
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl bento-card">
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-indigo-400">
              01
            </h3>
            <p className="font-bold text-white mb-1 text-sm sm:text-base">
              Design Code Harmony
            </p>
            <p className="text-xs text-zinc-500 leading-normal">
              I translate design intent into precise, living interfaces.
              Spacing, motion, and typography are treated as code-level
              concerns—not visual afterthoughts.
            </p>
          </div>
          <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl bento-card">
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-indigo-400">
              02
            </h3>
            <p className="font-bold text-white mb-1 text-sm sm:text-base">
              State Over Screens
            </p>
            <p className="text-xs text-zinc-500 leading-normal">
              Great frontends are driven by data, not pages. I model application
              state carefully so UI stays predictable, resilient, and easy to
              evolve.
            </p>
          </div>
          <div className="glass p-6 sm:p-8 rounded-2xl sm:rounded-3xl bento-card sm:col-span-2">
            <h3 className="text-2xl sm:text-3xl font-bold mb-2 text-indigo-400">
              03
            </h3>
            <p className="font-bold text-white mb-1 text-sm sm:text-base">
              Experience Beyond the UI
            </p>
            <p className="text-xs text-zinc-500 leading-normal">
              Frontend doesn't end at pixels. I focus on accessibility,
              micro-interactions, and feedback loops that make products feel
              responsive, inclusive, and alive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
