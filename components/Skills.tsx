import React from "react";
import { SKILLS } from "../constants";

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 px-8 lg:px-24 bg-[#080808]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-orange-600 mb-4 block">
            Capabilities
          </span>
          <h2 className="text-5xl font-bold tracking-tighter">The Stack</h2>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {SKILLS.map((skill) => (
          <div
            key={skill.name}
            className="glass p-6 rounded-2xl flex flex-col items-center justify-center bento-card text-center group"
          >
            <span className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300">
              {skill.icon}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-white transition-colors">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
