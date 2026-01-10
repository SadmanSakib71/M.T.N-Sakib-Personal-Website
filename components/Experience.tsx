import React from "react";
import { EXPERIENCES } from "../constants";

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-zinc-900/30"
    >
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 sm:mb-16 text-center">
          Work <span className="gradient-text">Journey</span>
        </h2>

        <div className="space-y-8 sm:space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className="relative pl-6 sm:pl-8 md:pl-0">
              {/* Mobile Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-600/30 md:hidden"></div>
              {/* Mobile Timeline Dot */}
              <div className="absolute left-0 top-0 w-3 h-3 rounded-full bg-blue-600 border-2 border-zinc-900 transform -translate-x-1.5 md:hidden"></div>
              {/* Desktop Timeline Dot */}
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-zinc-900 z-10"></div>

              <div
                className={`grid md:grid-cols-2 gap-6 sm:gap-8 items-start ${
                  index % 2 === 0 ? "md:text-right" : ""
                }`}
              >
                <div
                  className={`${
                    index % 2 === 0 ? "md:order-1" : "md:order-2"
                  } pl-6 sm:pl-8 md:pl-0`}
                >
                  <p className="text-blue-500 font-bold mb-1 text-sm sm:text-base">
                    {exp.period}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-zinc-400 font-medium mb-4 text-sm sm:text-base">
                    {exp.company}
                  </p>
                </div>

                <div
                  className={`${
                    index % 2 === 0 ? "md:order-2" : "md:order-1"
                  } p-4 sm:p-6 glass-card rounded-xl sm:rounded-2xl border border-zinc-800 text-left`}
                >
                  <ul className="space-y-2 sm:space-y-3">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="text-zinc-400 text-xs sm:text-sm flex items-start leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-3 shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
