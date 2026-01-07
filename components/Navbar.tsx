import React from "react";

const Navbar: React.FC = () => {
  const links = [
    { name: "Introduction", href: "#home", id: "01" },
    { name: "Philosophy", href: "#about", id: "02" },
    { name: "Expertise", href: "#skills", id: "03" },
    { name: "Creations", href: "#projects", id: "04" },
    { name: "Path", href: "#experience", id: "05" },
    { name: "Connect", href: "#contact", id: "06" },
  ];

  return (
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-[320px] p-12 border-r border-white/5 bg-[#050505] z-50">
      <div className="mb-20">
        <h1 className="text-2xl font-black tracking-tighter text-orange-600">
          M.T.N Sakib
        </h1>
        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500 font-bold mt-2">
          software engineer
        </p>
      </div>

      <nav className="flex-grow">
        <ul className="space-y-6">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="group flex items-baseline space-x-4 text-zinc-500 hover:text-white transition-colors duration-300"
              >
                <span className="text-sm font-semibold tracking-tight uppercase">
                  {link.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto pt-10 border-t border-white/5">
        <div className="flex space-x-4 mb-8">
          <a
            href="https://github.com/SadmanSakib71"
            className="text-zinc-600 hover:text-white transition-colors"
          >
            Github
          </a>
          <a
            href="https://www.linkedin.com/in/m-t-n-sakib/"
            className="text-zinc-600 hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
        <a
          href="../public/M.T.N Sakib Software Developer.pdf"
          className="text-[10px] font-bold uppercase tracking-widest text-orange-600 hover:text-white transition-colors"
        >
          Download Resume
        </a>
      </div>
    </aside>
  );
};

export default Navbar;
