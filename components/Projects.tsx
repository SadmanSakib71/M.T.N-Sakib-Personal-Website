import React from "react";
import { PROJECTS } from "../constants";

const Projects: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 md:py-32 px-6 sm:px-8 lg:px-24"
    >
      <div className="mb-12 sm:mb-16 md:mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter mb-4">
          {" "}
          Creations
        </h2>
      </div>

      <div className="space-y-16 sm:space-y-24 md:space-y-32">
        {PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            className={`flex flex-col ${
              idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
            } gap-8 sm:gap-12 md:gap-16 items-center group`}
          >
            <div className="w-full lg:w-3/5 relative overflow-hidden rounded-xl sm:rounded-2xl md:rounded-[2rem] glass">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
            </div>

            <div className="w-full lg:w-2/5">
              <div className="flex flex-wrap gap-2 mb-4 sm:mb-6">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] sm:text-[10px] font-mono text-orange-600 border border-orange-600/30 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 tracking-tight text-white">
                {project.title}
              </h3>
              <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                {project.description}
              </p>
              <div className="flex gap-4 sm:gap-6">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-sm font-bold uppercase tracking-widest text-white hover:text-orange-600 transition-colors"
                >
                  Launch Case Study
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
