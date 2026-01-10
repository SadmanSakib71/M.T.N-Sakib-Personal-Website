import React, { useState } from "react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: "Introduction", href: "#home", id: "01" },
    { name: "Philosophy", href: "#about", id: "02" },
    { name: "Expertise", href: "#skills", id: "03" },
    { name: "Creations", href: "#projects", id: "04" },
    { name: "Path", href: "#experience", id: "05" },
    { name: "Connect", href: "#contact", id: "06" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-white/5">
        <div className="flex items-center justify-between p-4">
          <div>
            <h1 className="text-lg font-black tracking-tighter text-orange-600">
              M.T.N Sakib
            </h1>
            <p className="text-[8px] uppercase tracking-[0.3em] text-zinc-500 font-bold">
              software engineer
            </p>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-zinc-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-[#050505]/98 backdrop-blur-md z-40 pt-20 px-6"
          onClick={handleLinkClick}
        >
          <nav
            className="flex flex-col space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="text-lg text-white-600 hover:text-white transition-colors py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-8 border-t border-white/5 space-y-4">
              <div className="flex space-x-6">
                <a
                  href="https://github.com/SadmanSakib71"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                  onClick={handleLinkClick}
                >
                  Github
                </a>
                <a
                  href="https://www.linkedin.com/in/m-t-n-sakib/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                  onClick={handleLinkClick}
                >
                  LinkedIn
                </a>
              </div>
              <a
                href="https://drive.google.com/file/d/1LL7Is89p_i-gOrNpvnu2B_pfin7bBaI8/view?usp=sharing"
                className="text-xs font-bold uppercase tracking-widest text-orange-600 hover:text-white transition-colors block"
                onClick={handleLinkClick}
              >
                Download Resume
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* Desktop Sidebar */}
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
            href="https://drive.google.com/file/d/1LL7Is89p_i-gOrNpvnu2B_pfin7bBaI8/view?usp=sharing"
            className="text-[10px] font-bold uppercase tracking-widest text-orange-600 hover:text-white transition-colors"
          >
            Download Resume
          </a>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
