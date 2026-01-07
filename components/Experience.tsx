
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 px-6 bg-zinc-900/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold mb-16 text-center">Work <span className="gradient-text">Journey</span></h2>
        
        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={exp.id} className="relative pl-8 md:pl-0">
              {/* Desktop Timeline Dot */}
              <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-blue-600 border-4 border-zinc-900 z-10"></div>
              
              <div className={`grid md:grid-cols-2 gap-8 items-start ${index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse'}`}>
                <div className={`${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                  <p className="text-blue-500 font-bold mb-1">{exp.period}</p>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <p className="text-zinc-400 font-medium mb-4">{exp.company}</p>
                </div>
                
                <div className={`${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} p-6 glass-card rounded-2xl border border-zinc-800 text-left`}>
                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-zinc-400 text-sm flex items-start">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 mr-3 shrink-0"></span>
                        {item}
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
