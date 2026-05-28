import { useEffect, useState } from "react";
import { Radio, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const Navbar = () => {

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Pages", path: "/pages" },
    { name: "Podcast", path: "/podcast" },
    { name: "Blog", path: "/blog" },
    { name: "Shop", path: "/shop" },
  ];

  // Prevent body scroll when mobile menu opens
  useEffect(() => {

    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };

  }, [isMobileMenuOpen]);

  return (
    <header
      className="
        sticky top-0 z-50
        w-full
        border-b border-black/5
        bg-white/70
        backdrop-blur-2xl
      "
    >

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10 lg:px-16">

        {/* LOGO */}
        <NavLink
          to="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="group flex items-center gap-3"
        >

          <div
            className="
              flex h-11 w-11 items-center justify-center
              rounded-2xl
              bg-black text-white
              shadow-lg shadow-black/10
              transition-all duration-300
              group-hover:rotate-6
              group-hover:scale-105
            "
          >
            <Radio size={18} />
          </div>

          <div className="leading-none">

            <h1 className="text-lg sm:text-xl font-black tracking-tight text-neutral-900">
               Demo
            </h1>

            <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400 mt-1">
              Podcast Studio
            </p>

          </div>

        </NavLink>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (

            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `
                  relative
                  text-sm
                  font-semibold
                  tracking-wide
                  transition-all duration-300
                  ${
                    isActive
                      ? "text-black"
                      : "text-neutral-500 hover:text-black"
                  }
                `
              }
            >

              {({ isActive }) => (
                <>

                  {link.name}

                  <span
                    className={`
                      absolute
                      -bottom-2
                      left-0
                      h-0.5
                      rounded-full
                      bg-black
                      transition-all duration-300
                      ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }
                    `}
                  />

                </>
              )}

            </NavLink>

          ))}

        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-3">

          {/* CTA */}
          <button
            className="
              hidden md:flex
              items-center gap-2
              rounded-full
              bg-black
              px-5 py-3
              text-xs font-semibold
              uppercase tracking-[0.2em]
              text-white
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-2xl
            "
          >
            Listen Live
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation"
            className="
              flex md:hidden
              items-center justify-center
              w-11 h-11
              rounded-2xl
              border border-neutral-200
              bg-white
              text-black
              transition-all duration-300
              hover:bg-neutral-100
            "
          >

            {isMobileMenuOpen ? (
              <X size={20} />
            ) : (
              <Menu size={20} />
            )}

          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden
          absolute top-20 left-0
          w-full
          overflow-hidden
          border-b border-neutral-200
          bg-white/95
          backdrop-blur-2xl
          transition-all duration-500
          ${
            isMobileMenuOpen
              ? "max-h-125 opacity-100"
              : "max-h-0 opacity-0 pointer-events-none"
          }
        `}
      >

        <nav className="flex flex-col px-6 py-6">

          {navLinks.map((link) => (

            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `
                  rounded-2xl
                  px-5 py-4
                  text-sm font-semibold
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-black text-white"
                      : "text-neutral-700 hover:bg-neutral-100"
                  }
                `
              }
            >

              {link.name}

            </NavLink>

          ))}

          {/* Mobile CTA */}
          <button
            className="
              mt-5
              rounded-2xl
              bg-black
              px-5 py-4
              text-sm font-semibold
              text-white
            "
          >
            Listen Live
          </button>

        </nav>

      </div>

    </header>
  );
};

export default Navbar;