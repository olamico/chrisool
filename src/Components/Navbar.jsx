import React from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { Disclosure, Transition } from "@headlessui/react";
import { Link, useLocation } from "react-router-dom"; // Added useLocation for active styling

const Navbar = () => {
  const location = useLocation(); // Hook to check which page we are on

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About us", path: "/about" },
    { name: "Contact us", path: "/contact" },
  ];

  return (
    <Disclosure
      as="nav"
      className="sticky top-0 z-50 w-full border-b border-slate-800 bg-[#020617]/90 backdrop-blur-xl"
    >
      {({ open }) => (
        <>
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            {/* Logo - Wrap in Link to go Home */}
            <Link
              to="/"
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-emerald-400 rounded-lg transform group-hover:rotate-12 transition-transform duration-300"></div>
              <h2 className="text-xl font-bold text-white tracking-tighter italic">
                CHRIS<span className="text-blue-500">OOL</span> TECH
              </h2>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                      location.pathname === link.path
                        ? "text-white bg-blue-600/20" // Style for active page
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Link to="/contact">
                <button className="px-6 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-full transition-all active:scale-95 shadow-lg shadow-blue-600/20">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Disclosure.Button className="p-2 text-slate-400 hover:text-white transition-colors">
                {open ? <X size={28} /> : <Menu size={28} />}
              </Disclosure.Button>
            </div>
          </div>

          {/* Mobile Menu Panel */}
          <Transition
            enter="transition duration-200 ease-out"
            enterFrom="transform scale-95 opacity-0"
            enterTo="transform scale-100 opacity-100"
            leave="transition duration-100 ease-in"
            leaveFrom="transform scale-100 opacity-100"
            leaveTo="transform scale-95 opacity-0"
          >
            <Disclosure.Panel className="md:hidden bg-[#020617] border-b border-slate-800 px-6 py-8 absolute w-full left-0 shadow-2xl">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Disclosure.Button
                    key={link.name}
                    as={Link} // Use Link instead of 'a'
                    to={link.path}
                    className="flex items-center justify-between text-xl font-semibold text-slate-300 hover:text-white py-2"
                  >
                    {link.name}
                    <ChevronRight className="text-blue-500" size={20} />
                  </Disclosure.Button>
                ))}
                <Link to="/contact">
                  <Disclosure.Button as="div">
                    <button className="mt-4 w-full py-4 text-center font-bold text-white bg-blue-600 rounded-2xl">
                      Get Started
                    </button>
                  </Disclosure.Button>
                </Link>
              </div>
            </Disclosure.Panel>
          </Transition>
        </>
      )}
    </Disclosure>
  );
};

export default Navbar;
